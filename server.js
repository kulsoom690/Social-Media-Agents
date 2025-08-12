const express = require('express');
const bodyParser = require('body-parser');
const { sendLinkedInMessage, manualLogin } = require('./platform/linkedin');

const app = express();
app.use(bodyParser.json());

// Manual login endpoint (run manually once)
app.get('/linkedin/login', async (req, res) => {
  try {
    await manualLogin();
    res.send('✅ Manual login completed. Cookies saved.');
  } catch (err) {
    console.error('❌ Manual login error:', err);
    res.status(500).send('❌ Manual login failed: ' + err.message);
  }
});

// Trigger message send
app.post('/send-message', async (req, res) => {
  const { platform, profileUrl, message } = req.body;

  console.log('📥 Incoming Request:', req.body);

  if (!platform || !profileUrl || !message) {
    return res.status(400).json({ success: false, error: 'Missing platform, profileUrl, or message.' });
  }

  try {
    let result;
    if (platform.toLowerCase() === 'linkedin') {
      result = await sendLinkedInMessage(profileUrl, message);
    } else {
      return res.status(400).json({ success: false, error: 'Unsupported platform' });
    }

    res.status(result.success ? 200 : 500).json(result);
  } catch (error) {
    console.error('❌ Backend Error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
