import React, { useState, useEffect } from 'react';
import { Search, Compass, Award } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { SkillBadge } from '../../components/common/SkillBadge';
import { skillService } from '../../services/api';
import { Skill, Category } from '../../types/user.types';

export const Skills: React.FC = () => {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    Promise.all([skillService.getSkills(), skillService.getCategories()])
      .then(([skillsRes, catsRes]) => {
        setSkills(skillsRes.data?.skills || []);
        setCategories(catsRes.data?.categories || []);
      })
      .finally(() => setIsLoading(false));
  }, []);

  const filteredSkills = skills.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase());
    const matchesCat =
      selectedCategory === 'all' || (s.category as any)?._id === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <h1 className="text-4xl font-extrabold tracking-tight">Explore Skills Directory</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">
          Browse all categories and discover subjects you can teach or learn on SkillSwap.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
        <Input
          placeholder="Search skills (e.g. WordPress, Python, Meta Ads)..."
          leftIcon={<Search className="w-4 h-4" />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            selectedCategory === 'all'
              ? 'bg-primary-600 text-white'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          All Categories
        </button>
        {categories.map((c) => (
          <button
            key={c._id}
            onClick={() => setSelectedCategory(c._id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedCategory === c._id
                ? 'bg-primary-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      {isLoading ? (
        <div className="text-center py-12 text-slate-400 text-sm">Loading skills directory...</div>
      ) : filteredSkills.length === 0 ? (
        <div className="text-center py-12 text-slate-400 text-sm">No skills found matching your search.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredSkills.map((skill) => (
            <Card key={skill._id} hover className="p-4 space-y-2">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-primary-50 dark:bg-primary-950 text-primary-600 shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">{skill.name}</h3>
                  <p className="text-[11px] text-slate-400">{(skill.category as any)?.name || 'General'}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
