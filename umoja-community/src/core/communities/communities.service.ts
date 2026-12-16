import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import type { Community } from './community.interface';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [];

  findAll(search?: string): Community[] {
    if (!search) return this.communities;
    const term = search.toLowerCase();
    return this.communities.filter((c) => c.name.toLowerCase().includes(term));
  }

  findOne(id: string): Community {
    const community = this.communities.find((c) => c.id === id);
    if (!community) {
      throw new NotFoundException(`Community ${id} not found`);
    }
    return community;
  }

  create(data: Pick<Community, 'name' | 'description' | 'type'>): Community {
    const community: Community = {
      id: randomUUID(),
      name: data.name,
      description: data.description,
      type: data.type,
      createdAt: new Date(),
    };
    this.communities.push(community);
    return community;
  }
}