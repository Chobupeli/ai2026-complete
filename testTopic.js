const assert = require('node:assert/strict');
const Topic = require('./models/topic');

const invalidTopic = new Topic({ title: 'AI' });
assert(invalidTopic.validateSync().errors.nick);

const validTopic = new Topic({ title: 'AI', nick: 'vision' });
assert(!validTopic.validateSync());

console.log('Проверка модели Topic прошла успешно');