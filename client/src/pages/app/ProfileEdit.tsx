import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { UploadCloud, Save, Plus, Award } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Textarea } from '../../components/ui/Textarea';
import { Select } from '../../components/ui/Select';
import { Button } from '../../components/ui/Button';
import { Avatar } from '../../components/ui/Avatar';
import { SkillBadge } from '../../components/common/SkillBadge';
import { useAuth } from '../../hooks/useAuth';
import { userService, skillService } from '../../services/api';
import { Skill } from '../../types/user.types';
import { toast } from '../../hooks/useToast';

export const ProfileEdit: React.FC = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();

  const [availableSkills, setAvailableSkills] = useState<Skill[]>([]);
  const [selectedTeach, setSelectedTeach] = useState<string[]>([]);
  const [selectedLearn, setSelectedLearn] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isAvatarUploading, setIsAvatarUploading] = useState(false);

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      fullName: user?.profile?.fullName || '',
      profession: user?.profile?.profession || '',
      bio: user?.profile?.bio || '',
      location: user?.profile?.location || '',
      timezone: user?.profile?.timezone || 'UTC',
      experience: user?.profile?.experience || 'intermediate',
      github: user?.profile?.github || '',
      linkedin: user?.profile?.linkedin || '',
      website: user?.profile?.website || '',
    },
  });

  useEffect(() => {
    if (user) {
      reset({
        fullName: user.profile?.fullName || '',
        profession: user.profile?.profession || '',
        bio: user.profile?.bio || '',
        location: user.profile?.location || '',
        timezone: user.profile?.timezone || 'UTC',
        experience: user.profile?.experience || 'intermediate',
        github: user.profile?.github || '',
        linkedin: user.profile?.linkedin || '',
        website: user.profile?.website || '',
      });

      const teachIds = user.skillsTeach?.map((s) => (typeof s === 'string' ? s : s._id)) || [];
      const learnIds = user.skillsLearn?.map((s) => (typeof s === 'string' ? s : s._id)) || [];
      setSelectedTeach(teachIds);
      setSelectedLearn(learnIds);
    }

    skillService.getSkills().then((res) => {
      setAvailableSkills(res.data?.skills || []);
    });
  }, [user, reset]);

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('avatar', file);

    setIsAvatarUploading(true);
    try {
      const res = await userService.uploadAvatar(formData);
      updateUser(res.data.user);
      toast.success('Avatar updated!');
    } catch {
      toast.error('Failed to upload avatar');
    } finally {
      setIsAvatarUploading(false);
    }
  };

  const toggleTeachSkill = (id: string) => {
    setSelectedTeach((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const toggleLearnSkill = (id: string) => {
    setSelectedLearn((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const onSubmit = async (data: any) => {
    setIsLoading(true);
    try {
      const userRes = await userService.updateMe(data);
      const skillRes = await userService.updateSkills({
        skillsTeach: selectedTeach,
        skillsLearn: selectedLearn,
      });

      updateUser(skillRes.data?.user || userRes.data?.user);
      toast.success('Profile and skills updated successfully!');
      navigate('/profile');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      <div className="space-y-1">
        <h1 className="text-2xl font-black text-slate-900 dark:text-slate-100">Edit Profile & Skills</h1>
        <p className="text-xs text-slate-500 font-medium">
          Update your public profile, bio, and the skills you teach and wish to learn.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Avatar Upload */}
        <Card className="p-6 flex items-center gap-6">
          <Avatar src={user?.profile?.avatarUrl} name={user?.profile?.fullName} size="xl" />
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
              Profile Photo
            </label>
            <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-200">
              <UploadCloud className="w-4 h-4" />
              <span>{isAvatarUploading ? 'Uploading...' : 'Choose new photo'}</span>
              <input type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
            </label>
          </div>
        </Card>

        {/* Basic Details */}
        <Card className="p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">Basic Information</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Full Name" {...register('fullName')} />
            <Input label="Professional Title" placeholder="e.g. Full-Stack Engineer" {...register('profession')} />
          </div>

          <Textarea label="Bio (Tell potential partners about yourself)" rows={4} {...register('bio')} />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Location" placeholder="e.g. Lahore, Pakistan" {...register('location')} />
            <Select
              label="Experience Level"
              options={[
                { value: 'beginner', label: 'Beginner' },
                { value: 'intermediate', label: 'Intermediate' },
                { value: 'advanced', label: 'Advanced' },
                { value: 'expert', label: 'Expert' },
              ]}
              {...register('experience')}
            />
          </div>
        </Card>

        {/* Skills You Teach */}
        <Card className="p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Award className="w-4 h-4 text-primary-600" />
              Skills You Can Teach
            </h2>
            <span className="text-xs font-bold text-primary-600">{selectedTeach.length} selected</span>
          </div>
          <p className="text-xs text-slate-400">Click to add/remove skills you are confident in teaching.</p>

          <div className="flex flex-wrap gap-2 pt-2">
            {availableSkills.map((s) => {
              const isSelected = selectedTeach.includes(s._id);
              return (
                <button
                  type="button"
                  key={s._id}
                  onClick={() => toggleTeachSkill(s._id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                    isSelected
                      ? 'bg-primary-600 text-white border-primary-600 shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {isSelected ? '✓ ' : '+ '}
                  {s.name}
                </button>
              );
            })}
          </div>
        </Card>

        {/* Skills You Want To Learn */}
        <Card className="p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Award className="w-4 h-4 text-accent-500" />
              Skills You Want to Learn
            </h2>
            <span className="text-xs font-bold text-accent-600">{selectedLearn.length} selected</span>
          </div>
          <p className="text-xs text-slate-400">Click to select skills you want to learn from mentors.</p>

          <div className="flex flex-wrap gap-2 pt-2">
            {availableSkills.map((s) => {
              const isSelected = selectedLearn.includes(s._id);
              return (
                <button
                  type="button"
                  key={s._id}
                  onClick={() => toggleLearnSkill(s._id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                    isSelected
                      ? 'bg-accent-600 text-white border-accent-600 shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {isSelected ? '✓ ' : '+ '}
                  {s.name}
                </button>
              );
            })}
          </div>
        </Card>

        {/* Links */}
        <Card className="p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">Social & Portfolio Links</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="GitHub URL" placeholder="https://github.com/..." {...register('github')} />
            <Input label="LinkedIn URL" placeholder="https://linkedin.com/in/..." {...register('linkedin')} />
          </div>
        </Card>

        <Button type="submit" variant="primary" size="lg" fullWidth isLoading={isLoading} leftIcon={<Save className="w-4 h-4" />}>
          Save All Changes
        </Button>
      </form>
    </div>
  );
};
