import React, { useState, useEffect } from 'react';
import { Award, Plus, Trash2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { skillService } from '../../services/api';
import { Skill, Category } from '../../types/user.types';
import { toast } from '../../hooks/useToast';

export const AdminSkills: React.FC = () => {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCat, setNewSkillCat] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const fetchSkills = () => {
    setIsLoading(true);
    Promise.all([skillService.getSkills(), skillService.getCategories()])
      .then(([sRes, cRes]) => {
        setSkills(sRes.data?.skills || []);
        setCategories(cRes.data?.categories || []);
      })
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  const handleCreateSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await skillService.createSkill({ name: newSkillName, categoryId: newSkillCat });
      toast.success('Skill added to directory!');
      setModalOpen(false);
      setNewSkillName('');
      fetchSkills();
    } catch {
      toast.error('Failed to create skill');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this skill?')) return;
    try {
      await skillService.deleteSkill(id);
      toast.success('Skill deleted');
      fetchSkills();
    } catch {
      toast.error('Failed to delete skill');
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Award className="w-6 h-6 text-primary-600" />
            Skills & Taxonomy
          </h1>
          <p className="text-xs text-slate-500 font-medium">Manage available skill tags and educational categories.</p>
        </div>

        <Button size="sm" variant="primary" leftIcon={<Plus className="w-4 h-4" />} onClick={() => setModalOpen(true)}>
          Add New Skill
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {skills.map((s) => (
          <Card key={s._id} className="p-4 flex items-center justify-between">
            <div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">{s.name}</h4>
              <p className="text-[11px] text-slate-400">{(s.category as any)?.name || 'General'}</p>
            </div>
            <button
              onClick={() => handleDelete(s._id)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </Card>
        ))}
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Add New Skill">
        <form onSubmit={handleCreateSkill} className="space-y-4">
          <Input
            label="Skill Name"
            placeholder="e.g. Flutter Mobile"
            value={newSkillName}
            onChange={(e) => setNewSkillName(e.target.value)}
            required
          />

          <div className="space-y-1.5">
            <label className="text-xs font-semibold">Category</label>
            <select
              value={newSkillCat}
              onChange={(e) => setNewSkillCat(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
              required
            >
              <option value="">Select Category</option>
              {categories.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <Button type="submit" variant="primary" fullWidth size="lg">
            Create Skill Tag
          </Button>
        </form>
      </Modal>
    </div>
  );
};
