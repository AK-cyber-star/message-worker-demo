# Messaging Queue - Redis
- Let’s initialize a simple Node.js express server that takes a problem submission (very similar to leetcode) as input and sends it to the queue
Let’s also create a worker service that picks up a problem, waits for 2 seconds and then proceeds to pick the next one