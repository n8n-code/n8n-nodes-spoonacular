import type { INodeProperties } from 'n8n-workflow';

export const miscDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					]
				}
			},
			"options": [
				{
					"name": "Talk To Chatbot",
					"value": "Talk To Chatbot",
					"action": "Talk to Chatbot",
					"description": "This endpoint can be used to have a conversation about food with the spoonacular chatbot. Use the \"Get Conversation Suggests\" endpoint to show your user what he or she can say.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/converse"
						}
					}
				},
				{
					"name": "Get Conversation Suggests",
					"value": "Get Conversation Suggests",
					"action": "Conversation Suggests",
					"description": "This endpoint returns suggestions for things the user can say or ask the chatbot.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/converse/suggest"
						}
					}
				},
				{
					"name": "Search Custom Foods",
					"value": "Search Custom Foods",
					"action": "Search Custom Foods",
					"description": "Search custom foods in a user's account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/customFoods/search"
						}
					}
				},
				{
					"name": "Detect Food In Text",
					"value": "Detect Food In Text",
					"action": "Detect Food in Text",
					"description": "Take any text and find all mentions of food contained within it. This task is also called Named Entity Recognition (NER). In this case, the entities are foods. Either dishes, such as pizza or cheeseburger, or ingredients, such as cucumber or almonds.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/food/detect"
						}
					}
				},
				{
					"name": "Image Analysis By URL",
					"value": "Image Analysis By URL",
					"action": "Image Analysis by URL",
					"description": "Analyze a food image. The API tries to classify the image, guess the nutrition, and find a matching recipes.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/images/analyze"
						}
					}
				},
				{
					"name": "Image Classification By URL",
					"value": "Image Classification By URL",
					"action": "Image Classification by URL",
					"description": "Classify a food image.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/images/classify"
						}
					}
				},
				{
					"name": "Get A Random Food Joke",
					"value": "Get A Random Food Joke",
					"action": "Random Food Joke",
					"description": "Get a random joke that is related to food. Caution: this is an endpoint for adults!",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/jokes/random"
						}
					}
				},
				{
					"name": "Search All Food",
					"value": "Search All Food",
					"action": "Search All Food",
					"description": "Search all food content with one call. That includes recipes, grocery products, menu items, simple foods (ingredients), and food videos.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/search"
						}
					}
				},
				{
					"name": "Search Site Content",
					"value": "Search Site Content",
					"action": "Search Site Content",
					"description": "Search spoonacular's site content. You'll be able to find everything that you could also find using the search suggestions on spoonacular.com. This is a suggest API so you can send partial strings as queries.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/site/search"
						}
					}
				},
				{
					"name": "Get Random Food Trivia",
					"value": "Get Random Food Trivia",
					"action": "Random Food Trivia",
					"description": "Returns random food trivia.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/trivia/random"
						}
					}
				},
				{
					"name": "Search Food Videos",
					"value": "Search Food Videos",
					"action": "Search Food Videos",
					"description": "Find recipe and other food related videos.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/videos/search"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /food/converse",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Talk To Chatbot"
					]
				}
			}
		},
		{
			"displayName": "Text",
			"name": "text",
			"required": true,
			"description": "The request / question / answer from the user to the chatbot.",
			"default": "donut recipes",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "text",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Talk To Chatbot"
					]
				}
			}
		},
		{
			"displayName": "Context ID",
			"name": "contextId",
			"description": "An arbitrary globally unique id for your conversation. The conversation can contain states so you should pass your context id if you want the bot to be able to remember the conversation.",
			"default": "342938",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "contextId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Talk To Chatbot"
					]
				}
			}
		},
		{
			"displayName": "API Key (Header)",
			"name": "security_apikeyscheme",
			"type": "string",
			"default": "",
			"description": "API key for apiKeyScheme (header: x-api-key)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"x-api-key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Talk To Chatbot"
					]
				}
			}
		},
		{
			"displayName": "GET /food/converse/suggest",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Get Conversation Suggests"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"required": true,
			"description": "A (partial) query from the user. The endpoint will return if it matches topics it can talk about.",
			"default": "tell",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "query",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Get Conversation Suggests"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"description": "The number of suggestions to return (between 1 and 25).",
			"default": 5,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Get Conversation Suggests"
					]
				}
			}
		},
		{
			"displayName": "API Key (Header)",
			"name": "security_apikeyscheme",
			"type": "string",
			"default": "",
			"description": "API key for apiKeyScheme (header: x-api-key)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"x-api-key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Get Conversation Suggests"
					]
				}
			}
		},
		{
			"displayName": "GET /food/customFoods/search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Search Custom Foods"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"description": "The (natural language) search query.",
			"default": "burger",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "query",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Search Custom Foods"
					]
				}
			}
		},
		{
			"displayName": "Username",
			"name": "username",
			"required": true,
			"description": "The username.",
			"default": "dsky",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "username",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Search Custom Foods"
					]
				}
			}
		},
		{
			"displayName": "Hash",
			"name": "hash",
			"required": true,
			"description": "The private hash for the username.",
			"default": "4b5v4398573406",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "hash",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Search Custom Foods"
					]
				}
			}
		},
		{
			"displayName": "Offset",
			"name": "offset",
			"description": "The number of results to skip (between 0 and 900).",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "offset",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Search Custom Foods"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"description": "The maximum number of items to return (between 1 and 100). Defaults to 10.",
			"default": 10,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Search Custom Foods"
					]
				}
			}
		},
		{
			"displayName": "API Key (Header)",
			"name": "security_apikeyscheme",
			"type": "string",
			"default": "",
			"description": "API key for apiKeyScheme (header: x-api-key)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"x-api-key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Search Custom Foods"
					]
				}
			}
		},
		{
			"displayName": "POST /food/detect",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Detect Food In Text"
					]
				}
			}
		},
		{
			"displayName": "Content Type",
			"name": "Content-Type",
			"description": "The content type.",
			"default": "application/json",
			"type": "options",
			"options": [
				{
					"name": "Application X Www Form Urlencoded",
					"value": "application/x-www-form-urlencoded"
				},
				{
					"name": "Application JSON",
					"value": "application/json"
				},
				{
					"name": "Multipart Form Data",
					"value": "multipart/form-data"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"Content-Type": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Detect Food In Text"
					]
				}
			}
		},
		{
			"displayName": "POST /food/detect<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Detect Food In Text"
					]
				}
			}
		},
		{
			"displayName": "API Key (Header)",
			"name": "security_apikeyscheme",
			"type": "string",
			"default": "",
			"description": "API key for apiKeyScheme (header: x-api-key)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"x-api-key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Detect Food In Text"
					]
				}
			}
		},
		{
			"displayName": "GET /food/images/analyze",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Image Analysis By URL"
					]
				}
			}
		},
		{
			"displayName": "Image URL",
			"name": "imageUrl",
			"required": true,
			"description": "The URL of the image to be analyzed.",
			"default": "https://spoonacular.com/recipeImages/635350-240x150.jpg",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "imageUrl",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Image Analysis By URL"
					]
				}
			}
		},
		{
			"displayName": "API Key (Header)",
			"name": "security_apikeyscheme",
			"type": "string",
			"default": "",
			"description": "API key for apiKeyScheme (header: x-api-key)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"x-api-key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Image Analysis By URL"
					]
				}
			}
		},
		{
			"displayName": "GET /food/images/classify",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Image Classification By URL"
					]
				}
			}
		},
		{
			"displayName": "Image URL",
			"name": "imageUrl",
			"required": true,
			"description": "The URL of the image to be classified.",
			"default": "https://spoonacular.com/recipeImages/635350-240x150.jpg",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "imageUrl",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Image Classification By URL"
					]
				}
			}
		},
		{
			"displayName": "API Key (Header)",
			"name": "security_apikeyscheme",
			"type": "string",
			"default": "",
			"description": "API key for apiKeyScheme (header: x-api-key)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"x-api-key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Image Classification By URL"
					]
				}
			}
		},
		{
			"displayName": "GET /food/jokes/random",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Get A Random Food Joke"
					]
				}
			}
		},
		{
			"displayName": "API Key (Header)",
			"name": "security_apikeyscheme",
			"type": "string",
			"default": "",
			"description": "API key for apiKeyScheme (header: x-api-key)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"x-api-key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Get A Random Food Joke"
					]
				}
			}
		},
		{
			"displayName": "GET /food/search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Search All Food"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"required": true,
			"description": "The search query.",
			"default": "apple",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "query",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Search All Food"
					]
				}
			}
		},
		{
			"displayName": "Offset",
			"name": "offset",
			"description": "The number of results to skip (between 0 and 900).",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "offset",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Search All Food"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"description": "The maximum number of items to return (between 1 and 100). Defaults to 10.",
			"default": 10,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Search All Food"
					]
				}
			}
		},
		{
			"displayName": "API Key (Header)",
			"name": "security_apikeyscheme",
			"type": "string",
			"default": "",
			"description": "API key for apiKeyScheme (header: x-api-key)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"x-api-key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Search All Food"
					]
				}
			}
		},
		{
			"displayName": "GET /food/site/search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Search Site Content"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"required": true,
			"description": "The query to search for. You can also use partial queries such as \"spagh\" to already find spaghetti recipes, articles, grocery products, and other content.",
			"default": "past",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "query",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Search Site Content"
					]
				}
			}
		},
		{
			"displayName": "API Key (Header)",
			"name": "security_apikeyscheme",
			"type": "string",
			"default": "",
			"description": "API key for apiKeyScheme (header: x-api-key)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"x-api-key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Search Site Content"
					]
				}
			}
		},
		{
			"displayName": "GET /food/trivia/random",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Get Random Food Trivia"
					]
				}
			}
		},
		{
			"displayName": "API Key (Header)",
			"name": "security_apikeyscheme",
			"type": "string",
			"default": "",
			"description": "API key for apiKeyScheme (header: x-api-key)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"x-api-key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Get Random Food Trivia"
					]
				}
			}
		},
		{
			"displayName": "GET /food/videos/search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Search Food Videos"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"description": "The (natural language) search query.",
			"default": "burger",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "query",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Search Food Videos"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"description": "The type of the recipes. See a full list of supported meal types.",
			"default": "main course",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Search Food Videos"
					]
				}
			}
		},
		{
			"displayName": "Cuisine",
			"name": "cuisine",
			"description": "The cuisine(s) of the recipes. One or more, comma separated. See a full list of supported cuisines.",
			"default": "italian",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "cuisine",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Search Food Videos"
					]
				}
			}
		},
		{
			"displayName": "Diet",
			"name": "diet",
			"description": "The diet for which the recipes must be suitable. See a full list of supported diets.",
			"default": "vegetarian",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "diet",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Search Food Videos"
					]
				}
			}
		},
		{
			"displayName": "Include Ingredients",
			"name": "includeIngredients",
			"description": "A comma-separated list of ingredients that the recipes should contain.",
			"default": "tomato,cheese",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "includeIngredients",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Search Food Videos"
					]
				}
			}
		},
		{
			"displayName": "Exclude Ingredients",
			"name": "excludeIngredients",
			"description": "A comma-separated list of ingredients or ingredient types that the recipes must not contain.",
			"default": "eggs",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "excludeIngredients",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Search Food Videos"
					]
				}
			}
		},
		{
			"displayName": "Min Length",
			"name": "minLength",
			"description": "Minimum video length in seconds.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minLength",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Search Food Videos"
					]
				}
			}
		},
		{
			"displayName": "Max Length",
			"name": "maxLength",
			"description": "Maximum video length in seconds.",
			"default": 999,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxLength",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Search Food Videos"
					]
				}
			}
		},
		{
			"displayName": "Offset",
			"name": "offset",
			"description": "The number of results to skip (between 0 and 900).",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "offset",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Search Food Videos"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"description": "The maximum number of items to return (between 1 and 100). Defaults to 10.",
			"default": 10,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Search Food Videos"
					]
				}
			}
		},
		{
			"displayName": "API Key (Header)",
			"name": "security_apikeyscheme",
			"type": "string",
			"default": "",
			"description": "API key for apiKeyScheme (header: x-api-key)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"x-api-key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Misc"
					],
					"operation": [
						"Search Food Videos"
					]
				}
			}
		},
];
