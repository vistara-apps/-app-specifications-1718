import { useState } from 'react';
import { Cpu, Database, Zap, CheckCircle } from 'lucide-react';

interface DeSciProject {
  id: string;
  name: string;
  description: string;
  category: string;
  rewardRate: number;
  participants: number;
  totalContributions: string;
}

interface UserContribution {
  projectId: string;
  projectName: string;
  hours: number;
  earned: number;
}

export default function DeSci() {
  const [projects] = useState<DeSciProject[]>([
    {
      id: '1',
      name: 'Quantum Computing Research',
      description: 'Contribute compute power to quantum algorithm simulations',
      category: 'Compute',
      rewardRate: 5.5,
      participants: 1247,
      totalContributions: '12,450 hrs',
    },
    {
      id: '2',
      name: 'Climate Data Analysis',
      description: 'Share processing power for climate modeling and predictions',
      category: 'Compute',
      rewardRate: 4.2,
      participants: 892,
      totalContributions: '8,920 hrs',
    },
    {
      id: '3',
      name: 'Medical Imaging Dataset',
      description: 'Contribute anonymized medical data for AI training',
      category: 'Data',
      rewardRate: 8.0,
      participants: 456,
      totalContributions: '2.4 TB',
    },
    {
      id: '4',
      name: 'Protein Folding Simulation',
      description: 'Help simulate protein structures for drug discovery',
      category: 'Compute',
      rewardRate: 6.8,
      participants: 2103,
      totalContributions: '24,560 hrs',
    },
  ]);

  const [contributions, setContributions] = useState<UserContribution[]>([
    { projectId: '1', projectName: 'Quantum Computing Research', hours: 12.5, earned: 68.75 },
    { projectId: '2', projectName: 'Climate Data Analysis', hours: 8.0, earned: 33.60 },
    { projectId: '4', projectName: 'Protein Folding Simulation', hours: 4.0, earned: 27.20 },
  ]);

  const [selectedProject, setSelectedProject] = useState<DeSciProject | null>(null);
  const [contributionHours, setContributionHours] = useState('1');

  const handleContribute = () => {
    if (!selectedProject) return;

    const hours = parseFloat(contributionHours);
    const earned = hours * selectedProject.rewardRate;

    const existingContribution = contributions.find(c => c.projectId === selectedProject.id);
    
    if (existingContribution) {
      setContributions(contributions.map(c => 
        c.projectId === selectedProject.id
          ? { ...c, hours: c.hours + hours, earned: c.earned + earned }
          : c
      ));
    } else {
      setContributions([
        ...contributions,
        {
          projectId: selectedProject.id,
          projectName: selectedProject.name,
          hours,
          earned,
        }
      ]);
    }

    setSelectedProject(null);
    setContributionHours('1');
  };

  const totalHours = contributions.reduce((sum, c) => sum + c.hours, 0);
  const totalEarned = contributions.reduce((sum, c) => sum + c.earned, 0);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">DeSci Contributions</h1>
        <p className="text-text-secondary">Contribute to scientific research and earn rewards</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <div className="card">
          <p className="text-text-secondary mb-2">Total Hours Contributed</p>
          <p className="text-2xl sm:text-3xl font-bold">{totalHours.toFixed(1)} hrs</p>
        </div>
        <div className="card">
          <p className="text-text-secondary mb-2">Total Earned</p>
          <p className="text-2xl sm:text-3xl font-bold text-success">${totalEarned.toFixed(2)}</p>
        </div>
        <div className="card">
          <p className="text-text-secondary mb-2">Active Projects</p>
          <p className="text-2xl sm:text-3xl font-bold">{contributions.length}</p>
        </div>
      </div>

      {/* My Contributions */}
      {contributions.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-4">My Contributions</h2>
          <div className="space-y-3">
            {contributions.map((contribution) => (
              <div key={contribution.projectId} className="card flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="font-semibold truncate">{contribution.projectName}</p>
                    <p className="text-text-secondary text-sm">{contribution.hours.toFixed(1)} hours contributed</p>
                  </div>
                </div>
                <div className="text-right sm:text-left">
                  <p className="text-success font-semibold">${contribution.earned.toFixed(2)}</p>
                  <p className="text-text-secondary text-sm">earned</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Available Projects */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Available Projects</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {projects.map((project) => (
            <div key={project.id} className="glow-card">
              <div className="flex items-start space-x-4 mb-4">
                <div className={`p-3 rounded-lg ${
                  project.category === 'Compute' ? 'bg-primary/20 text-primary' : 'bg-warning/20 text-warning'
                }`}>
                  {project.category === 'Compute' ? (
                    <Cpu className="w-6 h-6" />
                  ) : (
                    <Database className="w-6 h-6" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-semibold mb-1">{project.name}</h3>
                  <p className="text-text-secondary text-sm mb-3">{project.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-text-secondary text-xs mb-1">Reward Rate</p>
                      <p className="font-semibold text-success">${project.rewardRate}/hr</p>
                    </div>
                    <div>
                      <p className="text-text-secondary text-xs mb-1">Participants</p>
                      <p className="font-semibold">{project.participants.toLocaleString()}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="btn-primary w-full"
                  >
                    Contribute Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contribution Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="card max-w-md w-full">
            <h2 className="text-2xl font-bold mb-4">Contribute to Project</h2>
            <h3 className="text-lg font-semibold mb-6 text-text-secondary">{selectedProject.name}</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Contribution Duration (hours)
                </label>
                <input
                  type="number"
                  value={contributionHours}
                  onChange={(e) => setContributionHours(e.target.value)}
                  className="input w-full"
                  min="0.5"
                  step="0.5"
                />
              </div>

              <div className="card bg-primary/10 border-primary/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-text-secondary">Estimated Earnings</span>
                  <span className="text-2xl font-bold text-success">
                    ${(parseFloat(contributionHours || '0') * selectedProject.rewardRate).toFixed(2)}
                  </span>
                </div>
                <p className="text-sm text-text-secondary">
                  Based on {selectedProject.rewardRate} $/hr reward rate
                </p>
              </div>

              <div className="flex items-start space-x-2 p-3 bg-gray-800 rounded-md">
                <Zap className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <p className="text-sm text-text-secondary">
                  This transaction will be gasless thanks to Abstract's account abstraction
                </p>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={handleContribute}
                  className="btn-primary flex-1"
                  disabled={!contributionHours || parseFloat(contributionHours) <= 0}
                >
                  Start Contributing
                </button>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}