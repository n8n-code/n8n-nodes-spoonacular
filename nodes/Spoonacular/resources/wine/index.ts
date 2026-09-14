import type { INodeProperties } from 'n8n-workflow';

export const wineDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Wine"
					]
				}
			},
			"options": [
				{
					"name": "Get Wine Description",
					"value": "Get Wine Description",
					"action": "Wine Description",
					"description": "Get a simple description of a certain wine, e.g. \"malbec\", \"riesling\", or \"merlot\".",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/wine/description"
						}
					}
				},
				{
					"name": "Get Dish Pairing For Wine",
					"value": "Get Dish Pairing For Wine",
					"action": "Dish Pairing for Wine",
					"description": "Find a dish that goes well with a given wine.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/wine/dishes"
						}
					}
				},
				{
					"name": "Get Wine Pairing",
					"value": "Get Wine Pairing",
					"action": "Wine Pairing",
					"description": "Find a wine that goes well with a food. Food can be a dish name (\"steak\"), an ingredient name (\"salmon\"), or a cuisine (\"italian\").",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/wine/pairing"
						}
					}
				},
				{
					"name": "Get Wine Recommendation",
					"value": "Get Wine Recommendation",
					"action": "Wine Recommendation",
					"description": "Get a specific wine recommendation (concrete product) for a given wine type, e.g. \"merlot\".",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/wine/recommendation"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /food/wine/description",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Wine"
					],
					"operation": [
						"Get Wine Description"
					]
				}
			}
		},
		{
			"displayName": "Wine",
			"name": "wine",
			"required": true,
			"description": "The name of the wine that should be paired, e.g. \"merlot\", \"riesling\", or \"malbec\".",
			"default": "merlot",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "wine",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Wine"
					],
					"operation": [
						"Get Wine Description"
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
						"Wine"
					],
					"operation": [
						"Get Wine Description"
					]
				}
			}
		},
		{
			"displayName": "GET /food/wine/dishes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Wine"
					],
					"operation": [
						"Get Dish Pairing For Wine"
					]
				}
			}
		},
		{
			"displayName": "Wine",
			"name": "wine",
			"required": true,
			"description": "The type of wine that should be paired, e.g. \"merlot\", \"riesling\", or \"malbec\".",
			"default": "malbec",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "wine",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Wine"
					],
					"operation": [
						"Get Dish Pairing For Wine"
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
						"Wine"
					],
					"operation": [
						"Get Dish Pairing For Wine"
					]
				}
			}
		},
		{
			"displayName": "GET /food/wine/pairing",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Wine"
					],
					"operation": [
						"Get Wine Pairing"
					]
				}
			}
		},
		{
			"displayName": "Food",
			"name": "food",
			"required": true,
			"description": "The food to get a pairing for. This can be a dish (\"steak\"), an ingredient (\"salmon\"), or a cuisine (\"italian\").",
			"default": "steak",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "food",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Wine"
					],
					"operation": [
						"Get Wine Pairing"
					]
				}
			}
		},
		{
			"displayName": "Max Price",
			"name": "maxPrice",
			"description": "The maximum price for the specific wine recommendation in USD.",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxPrice",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Wine"
					],
					"operation": [
						"Get Wine Pairing"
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
						"Wine"
					],
					"operation": [
						"Get Wine Pairing"
					]
				}
			}
		},
		{
			"displayName": "GET /food/wine/recommendation",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Wine"
					],
					"operation": [
						"Get Wine Recommendation"
					]
				}
			}
		},
		{
			"displayName": "Wine",
			"name": "wine",
			"required": true,
			"description": "The type of wine to get a specific product recommendation for.",
			"default": "merlot",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "wine",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Wine"
					],
					"operation": [
						"Get Wine Recommendation"
					]
				}
			}
		},
		{
			"displayName": "Max Price",
			"name": "maxPrice",
			"description": "The maximum price for the specific wine recommendation in USD.",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxPrice",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Wine"
					],
					"operation": [
						"Get Wine Recommendation"
					]
				}
			}
		},
		{
			"displayName": "Min Rating",
			"name": "minRating",
			"description": "The minimum rating of the recommended wine between 0 and 1. For example, 0.8 equals 4 out of 5 stars.",
			"default": 0.7,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minRating",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Wine"
					],
					"operation": [
						"Get Wine Recommendation"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"description": "The number of wine recommendations expected (between 1 and 100).",
			"default": 3,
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
						"Wine"
					],
					"operation": [
						"Get Wine Recommendation"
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
						"Wine"
					],
					"operation": [
						"Get Wine Recommendation"
					]
				}
			}
		},
];
