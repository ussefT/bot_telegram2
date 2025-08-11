import { Env, TelegramMessage } from './types';
import { telegramApi } from './telegramApi';

export class handelMessage {

	constructor(private api:telegramApi) {

	}

	 async handel_message(message:TelegramMessage) {

		if(message.text!.startsWith("/")){
		}else{

		}
	}
}
