import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { defaultDescription } from './resources/default';

export class AmazonawsPersonalizeRuntime implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Amazonaws Personalize Runtime',
		name: 'N8nDevAmazonawsPersonalizeRuntime',
		icon: { light: 'file:./amazonaws-personalize-runtime.png', dark: 'file:./amazonaws-personalize-runtime.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'n8n community node for Amazonaws Personalize Runtime API',
		defaults: { name: 'Amazonaws Personalize Runtime' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevAmazonawsPersonalizeRuntimeApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Default",
					"value": "Default",
					"description": ""
				}
			],
			"default": ""
		},
		...defaultDescription
		],
	};
}
