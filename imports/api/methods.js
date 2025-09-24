import { Meteor } from 'meteor/meteor';
import { Tasks } from './tasks';

Meteor.methods({
  async 'tasks.insert'(title, description) {
    if (!this.userId) throw new Meteor.Error('Not authorized');

    // ✅ Use insertAsync instead of insert
    return await Tasks.insertAsync({
      title,
      description,
      owner: this.userId,
      createdAt: new Date(),
    });
  },

  async 'tasks.remove'(taskId) {
    if (!this.userId) throw new Meteor.Error('Not authorized');
    return await Tasks.removeAsync(taskId); // async remove
  },

  async 'tasks.update'(taskId, fields) {
    if (!this.userId) throw new Meteor.Error('Not authorized');
    return await Tasks.updateAsync(taskId, { $set: fields }); // async update
  },
});
// Tasks.insert({ ... });   // ❌ Not allowed on server in Meteor 3
// Correct code

// js
// Copy code
// await Tasks.insertAsync({ ... });   // ✅ Works
// Once you updated imports/api/methods.js to use insertAsync, updateAsync, and removeAsync, task creation and seeding started working normally.