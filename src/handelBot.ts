import { Logger } from './logger';
import { Update, Env, Message, CallbackQuery, TelegramMessage } from './types';
import { telegramApi } from './telegramApi';
import { handelMessage } from './handelMessage';


export async function handelBot(request: Request, env: Env): Promise<Response> {
	const loggerName='handleBot try: '
	try{

		const update:Update = await request.json();
		const callbackQuery=update.callback_query;
		const message=update.message;



		if(message){
			/*
			User send message handel
			 */
			const telApi=new telegramApi(env);
			const handleMess=new handelMessage(telApi);
			await handleMess.handel_message(update.message);

		}else if(callbackQuery){
			/*
			Query handel
			 */
			await handelQueryCallBack(callbackQuery,env);

		}

		Logger.info(`${loggerName} message: ${message}`);

		return new Response('OK', { status: 200 });

	}catch (error:any){
		Logger.error(`${loggerName}, ${error.message}`);
		return new Response(`Error: ${error.message}`, { status: 500 });

	}
}



async function handelQueryCallBack(callBack:CallbackQuery,env:Env) {

}
