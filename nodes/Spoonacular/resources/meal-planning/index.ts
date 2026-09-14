import type { INodeProperties } from 'n8n-workflow';

export const mealPlanningDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					]
				}
			},
			"options": [
				{
					"name": "Generate Meal Plan",
					"value": "Generate Meal Plan",
					"action": "Generate Meal Plan",
					"description": "Generate a meal plan with three meals per day (breakfast, lunch, and dinner).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mealplanner/generate"
						}
					}
				},
				{
					"name": "Clear Meal Plan Day",
					"value": "Clear Meal Plan Day",
					"action": "Clear Meal Plan Day",
					"description": "Delete all planned items from the user's meal plan for a specific day.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/mealplanner/{{$parameter[\"username\"]}}/day/{{$parameter[\"date\"]}}"
						}
					}
				},
				{
					"name": "Add To Meal Plan",
					"value": "Add To Meal Plan",
					"action": "Add to Meal Plan",
					"description": "Add an item to the user's meal plan.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/mealplanner/{{$parameter[\"username\"]}}/items"
						}
					}
				},
				{
					"name": "Delete From Meal Plan",
					"value": "Delete From Meal Plan",
					"action": "Delete from Meal Plan",
					"description": "Delete an item from the user's meal plan.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/mealplanner/{{$parameter[\"username\"]}}/items/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Shopping List",
					"value": "Get Shopping List",
					"action": "Get Shopping List",
					"description": "Get the current shopping list for the given user.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mealplanner/{{$parameter[\"username\"]}}/shopping-list"
						}
					}
				},
				{
					"name": "Add To Shopping List",
					"value": "Add To Shopping List",
					"action": "Add to Shopping List",
					"description": "Add an item to the current shopping list of a user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/mealplanner/{{$parameter[\"username\"]}}/shopping-list/items"
						}
					}
				},
				{
					"name": "Delete From Shopping List",
					"value": "Delete From Shopping List",
					"action": "Delete from Shopping List",
					"description": "Delete an item from the current shopping list of the user.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/mealplanner/{{$parameter[\"username\"]}}/shopping-list/items/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Generate Shopping List",
					"value": "Generate Shopping List",
					"action": "Generate Shopping List",
					"description": "Generate the shopping list for a user from the meal planner in a given time frame.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/mealplanner/{{$parameter[\"username\"]}}/shopping-list/{{$parameter[\"start-date\"]}}/{{$parameter[\"end-date\"]}}"
						}
					}
				},
				{
					"name": "Get Meal Plan Templates",
					"value": "Get Meal Plan Templates",
					"action": "Get Meal Plan Templates",
					"description": "Get meal plan templates from user or public ones.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mealplanner/{{$parameter[\"username\"]}}/templates"
						}
					}
				},
				{
					"name": "Add Meal Plan Template",
					"value": "Add Meal Plan Template",
					"action": "Add Meal Plan Template",
					"description": "Add a meal plan template for a user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/mealplanner/{{$parameter[\"username\"]}}/templates"
						}
					}
				},
				{
					"name": "Delete Meal Plan Template",
					"value": "Delete Meal Plan Template",
					"action": "Delete Meal Plan Template",
					"description": "Delete a meal plan template for a user.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/mealplanner/{{$parameter[\"username\"]}}/templates/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Meal Plan Template",
					"value": "Get Meal Plan Template",
					"action": "Get Meal Plan Template",
					"description": "Get information about a meal plan template.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mealplanner/{{$parameter[\"username\"]}}/templates/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Meal Plan Week",
					"value": "Get Meal Plan Week",
					"action": "Get Meal Plan Week",
					"description": "Retrieve a meal planned week for the given user. The username must be a spoonacular user and the hash must the the user's hash that can be found in his/her account.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mealplanner/{{$parameter[\"username\"]}}/week/{{$parameter[\"start-date\"]}}"
						}
					}
				},
				{
					"name": "Connect User",
					"value": "Connect User",
					"action": "Connect User",
					"description": "In order to call user-specific endpoints, you need to connect your app's users to spoonacular users.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users/connect"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /mealplanner/generate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Generate Meal Plan"
					]
				}
			}
		},
		{
			"displayName": "Time Frame",
			"name": "timeFrame",
			"description": "Either for one \"day\" or an entire \"week\".",
			"default": "day",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "timeFrame",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Generate Meal Plan"
					]
				}
			}
		},
		{
			"displayName": "Target Calories",
			"name": "targetCalories",
			"description": "What is the caloric target for one day? The meal plan generator will try to get as close as possible to that goal.",
			"default": 2000,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "targetCalories",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Generate Meal Plan"
					]
				}
			}
		},
		{
			"displayName": "Diet",
			"name": "diet",
			"description": "Enter a diet that the meal plan has to adhere to. See a full list of supported diets.",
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
						"Meal Planning"
					],
					"operation": [
						"Generate Meal Plan"
					]
				}
			}
		},
		{
			"displayName": "Exclude",
			"name": "exclude",
			"description": "A comma-separated list of allergens or ingredients that must be excluded.",
			"default": "shellfish, olives",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "exclude",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Generate Meal Plan"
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
						"Meal Planning"
					],
					"operation": [
						"Generate Meal Plan"
					]
				}
			}
		},
		{
			"displayName": "DELETE /mealplanner/{username}/day/{date}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Clear Meal Plan Day"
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
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Clear Meal Plan Day"
					]
				}
			}
		},
		{
			"displayName": "Date",
			"name": "date",
			"required": true,
			"description": "The date in the format yyyy-mm-dd.",
			"default": "2020-06-01",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Clear Meal Plan Day"
					]
				}
			}
		},
		{
			"displayName": "Hash",
			"name": "hash",
			"required": true,
			"description": "The private hash for the username.",
			"default": "",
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
						"Meal Planning"
					],
					"operation": [
						"Clear Meal Plan Day"
					]
				}
			}
		},
		{
			"displayName": "DELETE /mealplanner/{username}/day/{date}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Clear Meal Plan Day"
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
						"Meal Planning"
					],
					"operation": [
						"Clear Meal Plan Day"
					]
				}
			}
		},
		{
			"displayName": "POST /mealplanner/{username}/items",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Add To Meal Plan"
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
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Add To Meal Plan"
					]
				}
			}
		},
		{
			"displayName": "Hash",
			"name": "hash",
			"required": true,
			"description": "The private hash for the username.",
			"default": "",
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
						"Meal Planning"
					],
					"operation": [
						"Add To Meal Plan"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Date",
			"name": "date",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "date",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Add To Meal Plan"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Position",
			"name": "position",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "position",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Add To Meal Plan"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Slot",
			"name": "slot",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "slot",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Add To Meal Plan"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Add To Meal Plan"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Value",
			"name": "value",
			"type": "json",
			"default": "{\n  \"ingredients\": [\n    {}\n  ]\n}",
			"routing": {
				"send": {
					"property": "value",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Add To Meal Plan"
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
						"Meal Planning"
					],
					"operation": [
						"Add To Meal Plan"
					]
				}
			}
		},
		{
			"displayName": "DELETE /mealplanner/{username}/items/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Delete From Meal Plan"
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
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Delete From Meal Plan"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The shopping list item id.",
			"default": 15678,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Delete From Meal Plan"
					]
				}
			}
		},
		{
			"displayName": "Hash",
			"name": "hash",
			"required": true,
			"description": "The private hash for the username.",
			"default": "",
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
						"Meal Planning"
					],
					"operation": [
						"Delete From Meal Plan"
					]
				}
			}
		},
		{
			"displayName": "DELETE /mealplanner/{username}/items/{id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Delete From Meal Plan"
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
						"Meal Planning"
					],
					"operation": [
						"Delete From Meal Plan"
					]
				}
			}
		},
		{
			"displayName": "GET /mealplanner/{username}/shopping-list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Get Shopping List"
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
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Get Shopping List"
					]
				}
			}
		},
		{
			"displayName": "Hash",
			"name": "hash",
			"required": true,
			"description": "The private hash for the username.",
			"default": "",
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
						"Meal Planning"
					],
					"operation": [
						"Get Shopping List"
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
						"Meal Planning"
					],
					"operation": [
						"Get Shopping List"
					]
				}
			}
		},
		{
			"displayName": "POST /mealplanner/{username}/shopping-list/items",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Add To Shopping List"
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
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Add To Shopping List"
					]
				}
			}
		},
		{
			"displayName": "Hash",
			"name": "hash",
			"required": true,
			"description": "The private hash for the username.",
			"default": "",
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
						"Meal Planning"
					],
					"operation": [
						"Add To Shopping List"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Aisle",
			"name": "aisle",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "aisle",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Add To Shopping List"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Item",
			"name": "item",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "item",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Add To Shopping List"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Parse",
			"name": "parse",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "parse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Add To Shopping List"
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
						"Meal Planning"
					],
					"operation": [
						"Add To Shopping List"
					]
				}
			}
		},
		{
			"displayName": "DELETE /mealplanner/{username}/shopping-list/items/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Delete From Shopping List"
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
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Delete From Shopping List"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The shopping list item id.",
			"default": 15678,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Delete From Shopping List"
					]
				}
			}
		},
		{
			"displayName": "Hash",
			"name": "hash",
			"required": true,
			"description": "The private hash for the username.",
			"default": "",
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
						"Meal Planning"
					],
					"operation": [
						"Delete From Shopping List"
					]
				}
			}
		},
		{
			"displayName": "DELETE /mealplanner/{username}/shopping-list/items/{id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Delete From Shopping List"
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
						"Meal Planning"
					],
					"operation": [
						"Delete From Shopping List"
					]
				}
			}
		},
		{
			"displayName": "POST /mealplanner/{username}/shopping-list/{start-date}/{end-date}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Generate Shopping List"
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
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Generate Shopping List"
					]
				}
			}
		},
		{
			"displayName": "Start Date",
			"name": "start-date",
			"required": true,
			"description": "The start date in the format yyyy-mm-dd.",
			"default": "2020-06-01",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Generate Shopping List"
					]
				}
			}
		},
		{
			"displayName": "End Date",
			"name": "end-date",
			"required": true,
			"description": "The end date in the format yyyy-mm-dd.",
			"default": "2020-06-07",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Generate Shopping List"
					]
				}
			}
		},
		{
			"displayName": "Hash",
			"name": "hash",
			"required": true,
			"description": "The private hash for the username.",
			"default": "",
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
						"Meal Planning"
					],
					"operation": [
						"Generate Shopping List"
					]
				}
			}
		},
		{
			"displayName": "POST /mealplanner/{username}/shopping-list/{start-date}/{end-date}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Generate Shopping List"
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
						"Meal Planning"
					],
					"operation": [
						"Generate Shopping List"
					]
				}
			}
		},
		{
			"displayName": "GET /mealplanner/{username}/templates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Get Meal Plan Templates"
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
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Get Meal Plan Templates"
					]
				}
			}
		},
		{
			"displayName": "Hash",
			"name": "hash",
			"required": true,
			"description": "The private hash for the username.",
			"default": "",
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
						"Meal Planning"
					],
					"operation": [
						"Get Meal Plan Templates"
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
						"Meal Planning"
					],
					"operation": [
						"Get Meal Plan Templates"
					]
				}
			}
		},
		{
			"displayName": "POST /mealplanner/{username}/templates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Add Meal Plan Template"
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
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Add Meal Plan Template"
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
						"Meal Planning"
					],
					"operation": [
						"Add Meal Plan Template"
					]
				}
			}
		},
		{
			"displayName": "POST /mealplanner/{username}/templates<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Add Meal Plan Template"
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
						"Meal Planning"
					],
					"operation": [
						"Add Meal Plan Template"
					]
				}
			}
		},
		{
			"displayName": "DELETE /mealplanner/{username}/templates/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Delete Meal Plan Template"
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
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Delete Meal Plan Template"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The shopping list item id.",
			"default": 15678,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Delete Meal Plan Template"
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
						"Meal Planning"
					],
					"operation": [
						"Delete Meal Plan Template"
					]
				}
			}
		},
		{
			"displayName": "DELETE /mealplanner/{username}/templates/{id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Delete Meal Plan Template"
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
						"Meal Planning"
					],
					"operation": [
						"Delete Meal Plan Template"
					]
				}
			}
		},
		{
			"displayName": "GET /mealplanner/{username}/templates/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Get Meal Plan Template"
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
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Get Meal Plan Template"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The shopping list item id.",
			"default": 15678,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Get Meal Plan Template"
					]
				}
			}
		},
		{
			"displayName": "Hash",
			"name": "hash",
			"required": true,
			"description": "The private hash for the username.",
			"default": "",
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
						"Meal Planning"
					],
					"operation": [
						"Get Meal Plan Template"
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
						"Meal Planning"
					],
					"operation": [
						"Get Meal Plan Template"
					]
				}
			}
		},
		{
			"displayName": "GET /mealplanner/{username}/week/{start-date}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Get Meal Plan Week"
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
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Get Meal Plan Week"
					]
				}
			}
		},
		{
			"displayName": "Start Date",
			"name": "start-date",
			"required": true,
			"description": "The start date of the meal planned week in the format yyyy-mm-dd.",
			"default": "2020-06-01",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Get Meal Plan Week"
					]
				}
			}
		},
		{
			"displayName": "Hash",
			"name": "hash",
			"required": true,
			"description": "The private hash for the username.",
			"default": "",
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
						"Meal Planning"
					],
					"operation": [
						"Get Meal Plan Week"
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
						"Meal Planning"
					],
					"operation": [
						"Get Meal Plan Week"
					]
				}
			}
		},
		{
			"displayName": "POST /users/connect",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Connect User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Connect User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "First Name",
			"name": "firstName",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "firstName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Connect User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Last Name",
			"name": "lastName",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "lastName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Connect User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "username",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Meal Planning"
					],
					"operation": [
						"Connect User"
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
						"Meal Planning"
					],
					"operation": [
						"Connect User"
					]
				}
			}
		},
];
