const express = require('express');
const app = express();
const port = process.env.PORT || 4000;

app.use(express.json());

let jobRequests = [
  {
    id: 'job-1',
    customerId: 'customer-1',
    title: 'Leaking sink in bathroom',
    description: 'Water is dripping from the pipe below the sink. Needs urgent fix.',
    sizeInfo: 'Small fix',
    materialsInfo: 'Standard metal piping',
    region: 'Berlin Mitte',
    media: ['https://placekitten.com/400/300'],
    status: 'open',
  },
];

let chats = [
  {
    id: 'chat-1',
    jobId: 'job-1',
    customerId: 'customer-1',
    craftsmanId: 'craftsman-1',
    messages: [
      {
        id: 'msg-1',
        fromUserId: 'customer-1',
        toUserId: 'craftsman-1',
        timestamp: Date.now(),
        text: 'Hello! Can you help me with a leaking sink?'
      }
    ]
  }
];

app.post('/api/job/create', (req, res) => {
  const job = { ...req.body, id: `job-${Date.now()}`, status: 'open' };
  jobRequests.push(job);
  return res.json({ success: true, jobId: job.id });
});

app.get('/api/jobs/nearby', (req, res) => {
  const { region } = req.query;
  const matches = jobRequests.filter(job => job.status === 'open' && (!region || job.region === region));
  return res.json(matches);
});

app.post('/api/job/:id/accept', (req, res) => {
  const { id } = req.params;
  const { craftsmanId, priority } = req.body;
  const job = jobRequests.find(j => j.id === id);
  if (!job) {
    return res.status(404).json({ success: false, message: 'Job not found' });
  }
  job.status = 'matched';
  if (priority) {
    job.priority = true;
  }
  const chatId = `chat-${job.id}-${craftsmanId}`;
  if (!chats.find(c => c.id === chatId)) {
    chats.push({
      id: chatId,
      jobId: job.id,
      customerId: job.customerId,
      craftsmanId,
      messages: [
        {
          id: `msg-${Date.now()}`,
          fromUserId: craftsmanId,
          toUserId: job.customerId,
          timestamp: Date.now(),
          text: 'Thanks for your request! Let\'s connect about next steps.'
        }
      ]
    });
  }
  return res.json({ success: true, chatId });
});

app.get('/api/chat/:chatId/messages', (req, res) => {
  const { chatId } = req.params;
  const chat = chats.find(c => c.id === chatId);
  if (!chat) {
    return res.status(404).json({ success: false, message: 'Chat not found' });
  }
  return res.json(chat.messages);
});

app.post('/api/chat/:chatId/send', (req, res) => {
  const { chatId } = req.params;
  const chat = chats.find(c => c.id === chatId);
  if (!chat) {
    return res.status(404).json({ success: false, message: 'Chat not found' });
  }
  const message = {
    id: `msg-${Date.now()}`,
    fromUserId: req.body.fromUserId,
    toUserId: req.body.toUserId || 'customer-1',
    timestamp: Date.now(),
    text: req.body.text || '',
    offerPriceEUR: req.body.offerPriceEUR,
    proposedSlots: req.body.proposedSlots,
  };
  chat.messages.push(message);
  return res.json(chat.messages);
});

app.post('/api/review', (req, res) => {
  const { craftsmanId, stars, comment } = req.body;
  return res.json({ success: true, reviewId: `review-${Date.now()}`, craftsmanId, stars, comment });
});

app.listen(port, () => {
  console.log(`CraftMatch stub server running on port ${port}`);
});
