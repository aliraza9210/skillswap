/**
 * API tests for the core SkillSwap flow.
 * Runs against an in-memory MongoDB, so no local database is needed.
 * Run with: npm test
 */
import assert from 'node:assert';
import mongoose from 'mongoose';
import request from 'supertest';
import { MongoMemoryServer } from 'mongodb-memory-server';

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-access-secret-at-least-32-characters-long';
process.env.JWT_REFRESH_SECRET = 'test-refresh-secret-at-least-32-characters';

const password = 'TestPass1!';
let passed = 0;
const check = (name: string, condition: boolean, extra?: unknown) => {
  assert.ok(condition, `${name} failed: ${JSON.stringify(extra)}`);
  passed += 1;
  console.log(`ok ${passed} - ${name}`);
};

async function main() {
  const mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
  const { default: app } = await import('../src/app');
  const { Skill } = await import('../src/models/Skill.model');
  const { Category: SkillCategory } = await import('../src/models/Category.model');

  const health = await request(app).get('/health');
  check('health endpoint responds', health.status === 200 && health.body.status === 'ok', health.body);

  const missing = await request(app).get('/api/does-not-exist');
  check('unknown route returns 404 JSON', missing.status === 404 && missing.body.success === false, missing.body);

  const register = (name: string, email: string, username: string) =>
    request(app).post('/api/auth/register').send({ fullName: name, email, username, password });

  const ali = await register('Muhammad Ali', 'ali@example.com', 'ali_dev');
  check('register first user', [200, 201].includes(ali.status), ali.body);
  const sara = await register('Sara Khan', 'sara@example.com', 'sara_app');
  check('register second user', [200, 201].includes(sara.status), sara.body);

  const duplicate = await register('Ali Again', 'ali@example.com', 'ali_again');
  check('duplicate email is rejected', duplicate.status >= 400, duplicate.body);

  const weak = await request(app).post('/api/auth/register')
    .send({ fullName: 'Weak Pass', email: 'weak@example.com', username: 'weak_pass', password: 'weak' });
  check('weak password is rejected', weak.status === 400, weak.body);

  const login = await request(app).post('/api/auth/login').send({ email: 'ali@example.com', password });
  check('login with correct password', login.status === 200, login.body);
  const aliToken = login.body?.data?.accessToken || login.body?.accessToken || login.body?.data?.token;
  check('login returns an access token', Boolean(aliToken), login.body);

  const badLogin = await request(app).post('/api/auth/login').send({ email: 'ali@example.com', password: 'WrongPass1!' });
  check('login with wrong password is rejected', badLogin.status >= 400, badLogin.body);

  const saraLogin = await request(app).post('/api/auth/login').send({ email: 'sara@example.com', password });
  const saraToken = saraLogin.body?.data?.accessToken || saraLogin.body?.accessToken || saraLogin.body?.data?.token;
  const aliId = ali.body?.data?.user?._id || ali.body?.data?._id || login.body?.data?.user?._id;
  const saraId = sara.body?.data?.user?._id || sara.body?.data?._id || saraLogin.body?.data?.user?._id;
  check('both user ids are known', Boolean(aliId && saraId && saraToken), { aliId, saraId });

  const category = await SkillCategory.create({ name: 'Development', slug: 'development' });
  const webSkill = await Skill.create({ name: 'Web Development', slug: 'web-development', category: category._id });
  const appSkill = await Skill.create({ name: 'App Development', slug: 'app-development', category: category._id });

  const skills = await request(app).get('/api/skills');
  check('skills list responds', skills.status === 200, skills.body);

  const proposal = await request(app)
    .post('/api/proposals')
    .set('Authorization', `Bearer ${aliToken}`)
    .send({
      receiverId: saraId,
      skillOfferedId: webSkill._id.toString(),
      skillRequestedId: appSkill._id.toString(),
      message: 'I can teach you web development if you teach me app development.',
      sessions: 8,
      sessionDuration: 60,
      meetingPreference: 'manual',
    });
  check('create proposal (web dev for app dev)', [200, 201].includes(proposal.status), proposal.body);
  const proposalId = proposal.body?.data?._id || proposal.body?.data?.proposal?._id;
  check('proposal id returned', Boolean(proposalId), proposal.body);

  const unauthenticated = await request(app).get('/api/proposals');
  check('proposals require login', unauthenticated.status === 401, unauthenticated.body);

  const accept = await request(app)
    .patch(`/api/proposals/${proposalId}/accept`)
    .set('Authorization', `Bearer ${saraToken}`);
  check('receiver accepts proposal', accept.status === 200, accept.body);

  const agreement = await request(app)
    .post('/api/agreements')
    .set('Authorization', `Bearer ${aliToken}`)
    .send({ proposalId, title: 'Web development for app development', durationDays: 56, meetingProvider: 'manual' });
  check('create agreement from accepted proposal', agreement.status === 201, agreement.body);
  const agreementId = agreement.body?.data?.agreement?._id;
  check('agreement id returned', Boolean(agreementId), agreement.body);

  const acceptAgreement = await request(app)
    .patch(`/api/agreements/${agreementId}/accept`)
    .set('Authorization', `Bearer ${saraToken}`);
  check('other participant accepts agreement', acceptAgreement.status === 200, acceptAgreement.body);

  const agreements = await request(app)
    .get('/api/agreements')
    .set('Authorization', `Bearer ${aliToken}`);
  check('agreements list responds after acceptance', agreements.status === 200, agreements.body);

  console.log(`\n${passed} checks passed`);
  await mongoose.disconnect();
  await mongo.stop();
}

main().catch(async (err) => {
  console.error(err);
  await mongoose.disconnect().catch(() => undefined);
  process.exit(1);
});
