import { useState } from 'react';
import {
  Edit3, Save, X, Plus, Link, Globe,
  User, Mail, Phone, GraduationCap, MapPin, BookOpen, Tag
} from 'lucide-react';
import AppLayout from '../../components/layout/AppLayout';
import { menteeProfile } from '../../data/mockData';

// Read-only info chip
function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 py-2.5 border-b border-gray-50 dark:border-slate-800 last:border-0">
      <Icon size={15} className="text-slate-400 flex-shrink-0 mt-0.5" />
      <div>
        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide">{label}</p>
        <p className="text-sm font-medium text-slate-700 dark:text-slate-200 mt-0.5">{value}</p>
      </div>
    </div>
  );
}

// Editable tag input
function TagInput({ label, tags, setTags, color = 'blue' }) {
  const [inputVal, setInputVal] = useState('');
  const colorMap = {
    blue:   'bg-blue-100 dark:bg-blue-500/15 text-blue-700 dark:text-blue-400',
    purple: 'bg-purple-100 dark:bg-purple-500/15 text-purple-700 dark:text-purple-400',
    rose:   'bg-rose-100 dark:bg-rose-500/15 text-rose-700 dark:text-rose-400',
    amber:  'bg-amber-100 dark:bg-amber-500/15 text-amber-700 dark:text-amber-400',
    emerald:'bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400',
  };
  const cls = colorMap[color] || colorMap.blue;

  const add = () => {
    const val = inputVal.trim();
    if (val && !tags.includes(val)) setTags([...tags, val]);
    setInputVal('');
  };

  return (
    <div>
      <label className="input-label">{label}</label>
      <div className="flex flex-wrap gap-2 mb-2">
        {tags.map(tag => (
          <span key={tag} className={`badge ${cls} gap-1`}>
            {tag}
            <button onClick={() => setTags(tags.filter(t => t !== tag))} className="hover:opacity-70 ml-0.5">
              <X size={10} />
            </button>
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          value={inputVal}
          onChange={e => setInputVal(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), add())}
          placeholder={`Add ${label.toLowerCase()}...`}
          className="input text-xs py-2"
        />
        <button onClick={add} className="btn btn-secondary btn-sm px-3 flex-shrink-0">
          <Plus size={13} />
        </button>
      </div>
    </div>
  );
}

export default function MenteeProfile() {
  const [editing, setEditing] = useState(false);

  // Editable fields
  const [careerGoal, setCareerGoal] = useState(menteeProfile.careerGoals);
  const [interests, setInterests] = useState(menteeProfile.interests);
  const [hobbies, setHobbies] = useState(menteeProfile.hobbies);
  const [skills, setSkills] = useState(menteeProfile.skills);
  const [weakSubjects, setWeakSubjects] = useState(menteeProfile.weakSubjects);
  const [linkedin, setLinkedin] = useState(menteeProfile.linkedin);
  const [github, setGithub] = useState(menteeProfile.github);
  const [changed, setChanged] = useState(false);

  const handleSave = () => { setEditing(false); setChanged(false); };
  const handleCancel = () => { setEditing(false); };

  return (
    <AppLayout>
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="page-title">My Profile</h1>
            <p className="page-subtitle">Your information and preferences</p>
          </div>
          <div className="flex gap-2">
            {editing ? (
              <>
                <button onClick={handleCancel} className="btn btn-secondary btn-sm"><X size={13} /> Cancel</button>
                <button onClick={handleSave} className="btn btn-primary btn-sm"><Save size={13} /> Save Changes</button>
              </>
            ) : (
              <button onClick={() => setEditing(true)} className="btn btn-secondary btn-sm"><Edit3 size={13} /> Edit Preferences</button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          {/* LEFT: Non-editable profile info */}
          <div className="lg:col-span-2 space-y-4">
            {/* Avatar card */}
            <div className="card p-6 text-center">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-black text-3xl mx-auto mb-4">
                {menteeProfile.name.split(' ').map(n => n[0]).join('')}
              </div>
              <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">{menteeProfile.name}</h2>
              <p className="text-sm text-slate-400 mt-0.5">{menteeProfile.rollNo}</p>
              <div className="flex items-center justify-center gap-2 mt-3">
                <span className="badge badge-info">{menteeProfile.program}</span>
                <span className="badge badge-slate">{menteeProfile.semester}</span>
              </div>
            </div>

            {/* Basic Info */}
            <div className="card p-5">
              <h3 className="section-title mb-3">Student Information</h3>
              <p className="text-[10px] text-slate-400 mb-4 italic">This information is maintained by the university and cannot be edited.</p>
              <div>
                <InfoRow icon={Mail} label="Email" value={menteeProfile.email} />
                <InfoRow icon={Phone} label="Phone" value={menteeProfile.phone} />
                <InfoRow icon={GraduationCap} label="Program" value={menteeProfile.program} />
                <InfoRow icon={User} label="Assigned Mentor" value={menteeProfile.mentor} />
                <InfoRow icon={MapPin} label="Campus" value={menteeProfile.address} />
                <InfoRow icon={BookOpen} label="Blood Group" value={menteeProfile.bloodGroup} />
              </div>
            </div>
          </div>

          {/* RIGHT: Editable preferences */}
          <div className="lg:col-span-3 space-y-4">
            {/* Career Goals */}
            <div className="card p-5">
              <h3 className="section-title mb-4 flex items-center gap-2">
                <GraduationCap size={16} className="text-blue-500" />
                Career Goals
              </h3>
              {editing ? (
                <textarea
                  value={careerGoal}
                  onChange={e => setCareerGoal(e.target.value)}
                  className="textarea"
                  placeholder="Describe your career aspirations, goals, and the path you want to take..."
                />
              ) : (
                <div className="bg-slate-50 dark:bg-slate-800/40 rounded-xl p-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border border-gray-100 dark:border-slate-700">
                  {careerGoal || <span className="text-slate-400 italic">Not set yet. Click Edit Preferences to add your career goals.</span>}
                </div>
              )}
            </div>

            {/* Tags section */}
            <div className="card p-5 space-y-5">
              <h3 className="section-title flex items-center gap-2">
                <Tag size={16} className="text-purple-500" /> Interests & Skills
              </h3>

              {editing ? (
                <>
                  <TagInput label="Interests" tags={interests} setTags={setInterests} color="blue" />
                  <TagInput label="Hobbies" tags={hobbies} setTags={setHobbies} color="amber" />
                  <TagInput label="Technical Skills" tags={skills} setTags={setSkills} color="emerald" />
                  <TagInput label="Subjects to Improve" tags={weakSubjects} setTags={setWeakSubjects} color="rose" />
                </>
              ) : (
                <div className="space-y-4">
                  {[
                    { label: 'Interests', tags: interests, color: 'bg-blue-100 dark:bg-blue-500/15 text-blue-700 dark:text-blue-400' },
                    { label: 'Hobbies', tags: hobbies, color: 'bg-amber-100 dark:bg-amber-500/15 text-amber-700 dark:text-amber-400' },
                    { label: 'Technical Skills', tags: skills, color: 'bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400' },
                    { label: 'Subjects to Improve', tags: weakSubjects, color: 'bg-rose-100 dark:bg-rose-500/15 text-rose-700 dark:text-rose-400' },
                  ].map(({ label, tags, color }) => (
                    <div key={label}>
                      <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-2">{label}</p>
                      {tags.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {tags.map(t => (
                            <span key={t} className={`badge ${color}`}>{t}</span>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-slate-400 italic">Not set</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Social Links */}
            <div className="card p-5">
              <h3 className="section-title mb-4 flex items-center gap-2">
                <Globe size={16} className="text-blue-600" /> Social & Portfolio
              </h3>
              {editing ? (
                <div className="space-y-3">
                  <div>
                    <label className="input-label flex items-center gap-1.5"><Globe size={11} /> LinkedIn</label>
                    <input value={linkedin} onChange={e => setLinkedin(e.target.value)} className="input" placeholder="https://linkedin.com/in/..." />
                  </div>
                  <div>
                    <label className="input-label flex items-center gap-1.5"><Link size={11} /> GitHub</label>
                    <input value={github} onChange={e => setGithub(e.target.value)} className="input" placeholder="https://github.com/..." />
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {[
                    { icon: Globe, label: 'LinkedIn', val: linkedin, href: linkedin, color: 'text-blue-600 dark:text-blue-400' },
                    { icon: Link, label: 'GitHub', val: github, href: github, color: 'text-slate-700 dark:text-slate-300' },
                  ].map(item => (
                    <div key={item.label} className="flex items-center gap-3">
                      <item.icon size={16} className={item.color} />
                      {item.val ? (
                        <a href={item.href} target="_blank" rel="noreferrer" className="text-sm text-blue-500 hover:text-blue-400 hover:underline truncate">
                          {item.val}
                        </a>
                      ) : (
                        <span className="text-sm text-slate-400 italic">Not added</span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
