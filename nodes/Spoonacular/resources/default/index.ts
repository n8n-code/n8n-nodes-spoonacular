import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Search Restaurants",
					"value": "Search Restaurants",
					"action": "Search Restaurants",
					"description": "Search through thousands of restaurants (in North America) by location, cuisine, budget, and more.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/restaurants/search"
						}
					}
				},
				{
					"name": "Analyze Recipe",
					"value": "Analyze Recipe",
					"action": "Analyze Recipe",
					"description": "This endpoint allows you to send raw recipe information, such as title, servings, and ingredients, to then see what we compute (badges, diets, nutrition, and more). This is useful if you have your own recipe data and want to enrich it with our semantic analysis.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/recipes/analyze"
						}
					}
				},
				{
					"name": "Create Recipe Card Get",
					"value": "Create Recipe Card Get",
					"action": "Create Recipe Card",
					"description": "Generate a recipe card for a recipe.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/{{$parameter[\"id\"]}}/card"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /food/restaurants/search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Restaurants"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"description": "The search query.",
			"default": "beach cafe",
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
						"Default"
					],
					"operation": [
						"Search Restaurants"
					]
				}
			}
		},
		{
			"displayName": "Lat",
			"name": "lat",
			"description": "The latitude of the user's location.",
			"default": 37.7786357,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "lat",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Restaurants"
					]
				}
			}
		},
		{
			"displayName": "Lng",
			"name": "lng",
			"description": "The longitude of the user's location.\".",
			"default": -122.3918135,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "lng",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Restaurants"
					]
				}
			}
		},
		{
			"displayName": "Distance",
			"name": "distance",
			"description": "The distance around the location in miles.",
			"default": 2,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "distance",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Restaurants"
					]
				}
			}
		},
		{
			"displayName": "Budget",
			"name": "budget",
			"description": "The user's budget for a meal in USD.",
			"default": 20,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "budget",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Restaurants"
					]
				}
			}
		},
		{
			"displayName": "Cuisine",
			"name": "cuisine",
			"description": "The cuisine of the restaurant.",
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
						"Default"
					],
					"operation": [
						"Search Restaurants"
					]
				}
			}
		},
		{
			"displayName": "Min Rating",
			"name": "min-rating",
			"description": "The minimum rating of the restaurant between 0 and 5.",
			"default": 4.4,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "min-rating",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Restaurants"
					]
				}
			}
		},
		{
			"displayName": "Is Open",
			"name": "is-open",
			"description": "Whether the restaurant must be open at the time of search.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "is-open",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Restaurants"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "sort",
			"description": "How to sort the results, one of the following 'cheapest', 'fastest', 'rating', 'distance' or the default 'relevance'.",
			"default": "distance",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "sort",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Restaurants"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "The page number of results.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Restaurants"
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
						"Default"
					],
					"operation": [
						"Search Restaurants"
					]
				}
			}
		},
		{
			"displayName": "POST /recipes/analyze",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Analyze Recipe"
					]
				}
			}
		},
		{
			"displayName": "Language",
			"name": "language",
			"description": "The input language, either \"en\" or \"de\".",
			"default": "en",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "language",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Analyze Recipe"
					]
				}
			}
		},
		{
			"displayName": "Include Nutrition",
			"name": "includeNutrition",
			"description": "Whether nutrition data should be added to correctly parsed ingredients.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "includeNutrition",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Analyze Recipe"
					]
				}
			}
		},
		{
			"displayName": "Include Taste",
			"name": "includeTaste",
			"description": "Whether taste data should be added to correctly parsed ingredients.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "includeTaste",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Analyze Recipe"
					]
				}
			}
		},
		{
			"displayName": "Ingredients",
			"name": "ingredients",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "ingredients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Analyze Recipe"
					]
				}
			}
		},
		{
			"displayName": "Instructions",
			"name": "instructions",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "instructions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Analyze Recipe"
					]
				}
			}
		},
		{
			"displayName": "Servings",
			"name": "servings",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "servings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Analyze Recipe"
					]
				}
			}
		},
		{
			"displayName": "Title",
			"name": "title",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "title",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Analyze Recipe"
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
						"Default"
					],
					"operation": [
						"Analyze Recipe"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/{id}/card",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Recipe Card Get"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The recipe id.",
			"default": 4632,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Recipe Card Get"
					]
				}
			}
		},
		{
			"displayName": "Mask",
			"name": "mask",
			"description": "The mask to put over the recipe image (\"ellipseMask\", \"diamondMask\", \"starMask\", \"heartMask\", \"potMask\", \"fishMask\").",
			"default": "ellipseMask",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mask",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Recipe Card Get"
					]
				}
			}
		},
		{
			"displayName": "Background Image",
			"name": "backgroundImage",
			"description": "The background image (\"none\",\"background1\", or \"background2\").",
			"default": "background1",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "backgroundImage",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Recipe Card Get"
					]
				}
			}
		},
		{
			"displayName": "Background Color",
			"name": "backgroundColor",
			"description": "The background color for the recipe card as a hex-string.",
			"default": "ffffff",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "backgroundColor",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Recipe Card Get"
					]
				}
			}
		},
		{
			"displayName": "Font Color",
			"name": "fontColor",
			"description": "The font color for the recipe card as a hex-string.",
			"default": "333333",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fontColor",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Recipe Card Get"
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
						"Default"
					],
					"operation": [
						"Create Recipe Card Get"
					]
				}
			}
		},
];
