import {Env} from './types';

export async function resiterWorker(env: Env): Promise<Response>  {
	const webhookUrl = `${env.WORKER_URL}/webhook`;
	const url = `https://api.telegram.org/bot${env.BOT_TOKEN}/setWebhook?url=${encodeURIComponent(webhookUrl)}`;

	const response = await fetch(url);
	const result = await response.json();


	return new Response(JSON.stringify(result), {
		headers: { 'Content-Type': 'application/json' }
	});
}
