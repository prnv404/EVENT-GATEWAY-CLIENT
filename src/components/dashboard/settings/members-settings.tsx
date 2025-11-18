'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/input';
import { Plus, Search } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface Member {
  id: string;
  name: string;
  email: string;
  role: string;
  isYou: boolean;
}

const mockMembers: Member[] = [
  {
    id: '1',
    name: 'pranav',
    email: 'pranav@bus3.in',
    role: 'Owner',
    isYou: true,
  },
];

export function MembersSettings() {
  const [activeTab, setActiveTab] = useState<'members' | 'invited'>('members');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMembers = mockMembers.filter(
    (member) =>
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-lg font-normal mb-1">Organization members</h2>
          <p className="text-sm text-muted-foreground">
            All organization members can access open projects.
          </p>
        </div>
        <Button className="gap-2 bg-blue-600 hover:bg-blue-700 cursor-pointer">
          <Plus className="h-4 w-4" />
          Add members
        </Button>
      </div>

      {/* Tabs and Search */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex gap-1 border-b">
          <button
            onClick={() => setActiveTab('members')}
            className={`px-4 py-2 text-sm font-medium cursor-pointer transition-colors ${
              activeTab === 'members'
                ? 'border-b-2 border-primary text-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Members
            <Badge variant="secondary" className="ml-2 rounded-full">
              {mockMembers.length}
            </Badge>
          </button>
          <button
            onClick={() => setActiveTab('invited')}
            className={`px-4 py-2 text-sm font-medium cursor-pointer transition-colors ${
              activeTab === 'invited'
                ? 'border-b-2 border-primary text-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Invited
          </button>
        </div>

        {/* Search */}
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* Members List */}
      {activeTab === 'members' && (
        <div className="space-y-3">
          {filteredMembers.length > 0 ? (
            filteredMembers.map((member) => (
              <div
                key={member.id}
                className="flex items-center justify-between p-4 rounded-lg border bg-card"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-normal">
                      {member.name}
                      {member.isYou && (
                        <span className="text-muted-foreground"> (You)</span>
                      )}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{member.email}</p>
                </div>
                <Badge variant="secondary" className="rounded-md">
                  {member.role}
                </Badge>
              </div>
            ))
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              No members found
            </div>
          )}
        </div>
      )}

      {activeTab === 'invited' && (
        <div className="text-center py-12 text-muted-foreground">
          No invited members
        </div>
      )}
    </div>
  );
}
