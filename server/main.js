import { Meteor } from 'meteor/meteor';
import { Accounts } from 'meteor/accounts-base';
import { Tasks } from '../imports/api/tasks';
import '../imports/api/methods';

// This logic runs inside Meteor.startup(), which executes once when the Meteor server starts up (not for each user login or registration).
// It specifically targets a hardcoded "demo user" (username: 'demoUser', password: 'demoPass').



Meteor.publish('tasks', function () {
  if (!this.userId) return this.ready();
  return Tasks.find({ owner: this.userId });
});

Meteor.startup(async () => {
  console.log('Server running...');

  const username = 'demoUser';
  const password = 'demoPass';

  // Ensure default user
  let user = Accounts.findUserByUsername(username);
  if (!user) {
    const newId = Accounts.createUser({ username, password });
    user = Meteor.users.findOne(newId); // make sure we have the full doc
    console.log(`Created default user: ${username}`);
  } else {
    console.log(`Default user already exists: ${username}`);
  }
  const userId = user._id;

  // Seed starter tasks if none
  const taskCount = await Tasks.find({ owner: userId }).countAsync();
  if (taskCount === 0) {
    const starterTasks = [
      { title: 'Welcome to Task Manager', description: 'Edit or delete this task.' },
      { title: 'Learn Meteor', description: 'Check out the Meteor documentation.' },
      { title: 'Build Features', description: 'Add more CRUD operations.' }
    ];

    for (const task of starterTasks) {
      await Tasks.insertAsync({
        ...task,
        owner: userId,
        createdAt: new Date()
      });
    }
    console.log(`Inserted ${starterTasks.length} starter tasks for ${username}`);
  } else {
    console.log('Starter tasks already present.');
  }
});
