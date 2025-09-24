import { Template } from 'meteor/templating';
import { Meteor } from 'meteor/meteor';
import { Tasks } from '../imports/api/tasks';
import '../imports/api/methods';
import './main.html';

Template.taskApp.onCreated(function () {
  this.autorun(() => {
    if (Meteor.userId()) {
      this.subscribe('tasks');
    }
  });
});


Template.taskApp.helpers({
  tasks() {
    return Tasks.find({}, { sort: { createdAt: -1 } });
  }
});

// Add Task
Template.taskApp.events({
  'submit #add-task-form'(event) {
    event.preventDefault();
    const title = event.target.title.value;
    const description = event.target.description.value;
    console.log('Submitting task, userId:', Meteor.userId(), 'title:', title, 'description:', description);

    console.log('Calling tasks.insert method');
    Meteor.call('tasks.insert', title, description, (error, result) => {
      if (error) {
        console.error('Error inserting task:', error);
      } else {
        console.log('Task inserted successfully');
      }
    });
    event.target.reset();
  },

  // Delete Task
  'click .delete-task'(event) {
    const taskId = event.currentTarget.dataset.id;
    Meteor.call('tasks.remove', taskId);
  },

  // Edit Task
  'click .edit-task'(event) {
    const taskId = event.currentTarget.dataset.id;
    const newTitle = prompt('Enter new title:');
    const newDescription = prompt('Enter new description:');
    if (newTitle && newDescription) {
      Meteor.call('tasks.update', taskId, { title: newTitle, description: newDescription });
    }
  },

  // Logout
  'click #logout'() {
    Meteor.logout();
  }
});

// Login / Register
Template.loginForm.events({
  'submit #login-form'(event) {
    event.preventDefault();
    const username = event.target.username.value.trim();
    const password = event.target.password.value.trim();

    if (!username || !password) {
      alert('Both username and password are required.');
      return;
    }

    // Try logging in first
    
    Meteor.loginWithPassword(username, password, (err) => {
      if (err) {
        // If login fails, create new user
        Accounts.createUser({ username, password }, (error) => {
          if (error) {
            alert(error.reason);
          } else {
            console.log('User registered and logged in');
          }
        });
      } else {
        console.log('User logged in');
      }
    });
  }
});

