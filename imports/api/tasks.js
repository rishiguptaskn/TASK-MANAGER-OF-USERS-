import { Mongo } from 'meteor/mongo';

export const Tasks = new Mongo.Collection('tasks');

// Allow all operations for debugging
// make global for debugging
if (Meteor.isClient) {
  window.Tasks = Tasks;
}
