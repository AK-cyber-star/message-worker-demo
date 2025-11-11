import { createClient } from "redis";

const client = createClient();

async function processSubmission(submission: string) {
    const { problemId, code, language } = JSON.parse(submission);
    
    console.log(`Processing submission for problemId: ${problemId}`)
    console.log(`Code: ${code}`)
    console.log(`Language: ${language}`)
    
    // Stimulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log(`Finished processing submission for problemId: ${problemId}`);
}

async function startWorker() {
    try {
        await client.connect();
        console.log("Worker connected to Redis")

        // Main loop
        while (true) {
            try {
                const submission = await client.brPop("problems", 0);
                console.log("Submission: ", submission);
                // @ts-ignore
                await processSubmission(submission.element);
            } catch (e: any) {
                console.error("Error processing Submission: ", e.message);
            }
        }
    } catch (e: any) {
        console.error("Failed to connect to Redis: ", e.message);
    }
}

startWorker();