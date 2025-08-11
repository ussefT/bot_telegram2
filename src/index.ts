

import { handelBot } from './handelBot';
import {resiterWorker} from './registerWorker';
import { Env } from './types';

export default {
	async fetch(request, env:Env, ctx): Promise<Response> {

		const url=new URL(request.url);

		/*
		Telegram request
		 */
		if (request.method === "POST" && url.pathname==='/webhook') {

		/*
		Handel bot
		 */
			return handelBot(request,env);

			/*
			Search browser workerUrl/cofig
			 */
		}else if(request.method === "GET" && url.pathname==='/config') {
			/*
			Reqeust from browser
			 */
			return resiterWorker(env);
		}

		return new Response('Hello World!');
	},
} satisfies ExportedHandler<Env>;
