import type { INodeProperties } from 'n8n-workflow';

export const ingredientsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					]
				}
			},
			"options": [
				{
					"name": "Autocomplete Ingredient Search",
					"value": "Autocomplete Ingredient Search",
					"action": "Autocomplete Ingredient Search",
					"description": "Autocomplete the entry of an ingredient.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/ingredients/autocomplete"
						}
					}
				},
				{
					"name": "Map Ingredients To Grocery Products",
					"value": "Map Ingredients To Grocery Products",
					"action": "Map Ingredients to Grocery Products",
					"description": "Map a set of ingredients to products you can buy in the grocery store.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/food/ingredients/map"
						}
					}
				},
				{
					"name": "Ingredient Search",
					"value": "Ingredient Search",
					"action": "Ingredient Search",
					"description": "Search for simple whole foods (e.g. fruits, vegetables, nuts, grains, meat, fish, dairy etc.).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/ingredients/search"
						}
					}
				},
				{
					"name": "Get Ingredient Substitutes",
					"value": "Get Ingredient Substitutes",
					"action": "Get Ingredient Substitutes",
					"description": "Search for substitutes for a given ingredient.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/ingredients/substitutes"
						}
					}
				},
				{
					"name": "Compute Ingredient Amount",
					"value": "Compute Ingredient Amount",
					"action": "Compute Ingredient Amount",
					"description": "Compute the amount you need of a certain ingredient for a certain nutritional goal. For example, how much pineapple do you have to eat to get 10 grams of protein?",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/ingredients/{{$parameter[\"id\"]}}/amount"
						}
					}
				},
				{
					"name": "Get Ingredient Information",
					"value": "Get Ingredient Information",
					"action": "Get Ingredient Information",
					"description": "Use an ingredient id to get all available information about an ingredient, such as its image and supermarket aisle.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/ingredients/{{$parameter[\"id\"]}}/information"
						}
					}
				},
				{
					"name": "Get Ingredient Substitutes By ID",
					"value": "Get Ingredient Substitutes By ID",
					"action": "Get Ingredient Substitutes by ID",
					"description": "Search for substitutes for a given ingredient.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/ingredients/{{$parameter[\"id\"]}}/substitutes"
						}
					}
				},
				{
					"name": "Visualize Ingredients",
					"value": "Visualize Ingredients",
					"action": "Ingredients Widget",
					"description": "Visualize ingredients of a recipe. You can play around with that endpoint!",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/recipes/visualizeIngredients"
						}
					}
				},
				{
					"name": "Ingredients By ID Image",
					"value": "Ingredients By ID Image",
					"action": "Ingredients by ID Image",
					"description": "Visualize a recipe's ingredient list.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/{{$parameter[\"id\"]}}/ingredientWidget.png"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /food/ingredients/autocomplete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Autocomplete Ingredient Search"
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
						"Ingredients"
					],
					"operation": [
						"Autocomplete Ingredient Search"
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
						"Ingredients"
					],
					"operation": [
						"Autocomplete Ingredient Search"
					]
				}
			}
		},
		{
			"displayName": "Meta Information",
			"name": "metaInformation",
			"description": "Whether to return more meta information about the ingredients.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "metaInformation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Autocomplete Ingredient Search"
					]
				}
			}
		},
		{
			"displayName": "Intolerances",
			"name": "intolerances",
			"description": "A comma-separated list of intolerances. All recipes returned must not contain ingredients that are not suitable for people with the intolerances entered. See a full list of supported intolerances.",
			"default": "egg",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "intolerances",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Autocomplete Ingredient Search"
					]
				}
			}
		},
		{
			"displayName": "Language",
			"name": "language",
			"description": "The language of the input. Either 'en' or 'de'.",
			"default": "en",
			"type": "options",
			"options": [
				{
					"name": "En",
					"value": "en"
				},
				{
					"name": "De",
					"value": "de"
				}
			],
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
						"Ingredients"
					],
					"operation": [
						"Autocomplete Ingredient Search"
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
						"Ingredients"
					],
					"operation": [
						"Autocomplete Ingredient Search"
					]
				}
			}
		},
		{
			"displayName": "POST /food/ingredients/map",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Map Ingredients To Grocery Products"
					]
				}
			}
		},
		{
			"required": true,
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
						"Ingredients"
					],
					"operation": [
						"Map Ingredients To Grocery Products"
					]
				}
			}
		},
		{
			"required": true,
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
						"Ingredients"
					],
					"operation": [
						"Map Ingredients To Grocery Products"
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
						"Ingredients"
					],
					"operation": [
						"Map Ingredients To Grocery Products"
					]
				}
			}
		},
		{
			"displayName": "GET /food/ingredients/search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Ingredient Search"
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
						"Ingredients"
					],
					"operation": [
						"Ingredient Search"
					]
				}
			}
		},
		{
			"displayName": "Add Children",
			"name": "addChildren",
			"description": "Whether to add children of found foods.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "addChildren",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Ingredient Search"
					]
				}
			}
		},
		{
			"displayName": "Min Protein Percent",
			"name": "minProteinPercent",
			"description": "The minimum percentage of protein the food must have (between 0 and 100).",
			"default": 10,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minProteinPercent",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Ingredient Search"
					]
				}
			}
		},
		{
			"displayName": "Max Protein Percent",
			"name": "maxProteinPercent",
			"description": "The maximum percentage of protein the food can have (between 0 and 100).",
			"default": 90,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxProteinPercent",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Ingredient Search"
					]
				}
			}
		},
		{
			"displayName": "Min Fat Percent",
			"name": "minFatPercent",
			"description": "The minimum percentage of fat the food must have (between 0 and 100).",
			"default": 10,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minFatPercent",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Ingredient Search"
					]
				}
			}
		},
		{
			"displayName": "Max Fat Percent",
			"name": "maxFatPercent",
			"description": "The maximum percentage of fat the food can have (between 0 and 100).",
			"default": 90,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxFatPercent",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Ingredient Search"
					]
				}
			}
		},
		{
			"displayName": "Min Carbs Percent",
			"name": "minCarbsPercent",
			"description": "The minimum percentage of carbs the food must have (between 0 and 100).",
			"default": 10,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minCarbsPercent",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Ingredient Search"
					]
				}
			}
		},
		{
			"displayName": "Max Carbs Percent",
			"name": "maxCarbsPercent",
			"description": "The maximum percentage of carbs the food can have (between 0 and 100).",
			"default": 90,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxCarbsPercent",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Ingredient Search"
					]
				}
			}
		},
		{
			"displayName": "Meta Information",
			"name": "metaInformation",
			"description": "Whether to return more meta information about the ingredients.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "metaInformation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Ingredient Search"
					]
				}
			}
		},
		{
			"displayName": "Intolerances",
			"name": "intolerances",
			"description": "A comma-separated list of intolerances. All recipes returned must not contain ingredients that are not suitable for people with the intolerances entered. See a full list of supported intolerances.",
			"default": "egg",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "intolerances",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Ingredient Search"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "sort",
			"description": "The strategy to sort recipes by. See a full list of supported sorting options.",
			"default": "calories",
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
						"Ingredients"
					],
					"operation": [
						"Ingredient Search"
					]
				}
			}
		},
		{
			"displayName": "Sort Direction",
			"name": "sortDirection",
			"description": "The direction in which to sort. Must be either 'asc' (ascending) or 'desc' (descending).",
			"default": "asc",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "sortDirection",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Ingredient Search"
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
						"Ingredients"
					],
					"operation": [
						"Ingredient Search"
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
						"Ingredients"
					],
					"operation": [
						"Ingredient Search"
					]
				}
			}
		},
		{
			"displayName": "Language",
			"name": "language",
			"description": "The language of the input. Either 'en' or 'de'.",
			"default": "en",
			"type": "options",
			"options": [
				{
					"name": "En",
					"value": "en"
				},
				{
					"name": "De",
					"value": "de"
				}
			],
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
						"Ingredients"
					],
					"operation": [
						"Ingredient Search"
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
						"Ingredients"
					],
					"operation": [
						"Ingredient Search"
					]
				}
			}
		},
		{
			"displayName": "GET /food/ingredients/substitutes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Get Ingredient Substitutes"
					]
				}
			}
		},
		{
			"displayName": "Ingredient Name",
			"name": "ingredientName",
			"required": true,
			"description": "The name of the ingredient you want to replace.",
			"default": "butter",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ingredientName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Get Ingredient Substitutes"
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
						"Ingredients"
					],
					"operation": [
						"Get Ingredient Substitutes"
					]
				}
			}
		},
		{
			"displayName": "GET /food/ingredients/{id}/amount",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Compute Ingredient Amount"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The id of the ingredient you want the amount for.",
			"default": 9266,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Compute Ingredient Amount"
					]
				}
			}
		},
		{
			"displayName": "Nutrient",
			"name": "nutrient",
			"required": true,
			"description": "The target nutrient. See a list of supported nutrients.",
			"default": "protein",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nutrient",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Compute Ingredient Amount"
					]
				}
			}
		},
		{
			"displayName": "Target",
			"name": "target",
			"required": true,
			"description": "The target number of the given nutrient.",
			"default": 2,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "target",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Compute Ingredient Amount"
					]
				}
			}
		},
		{
			"displayName": "Unit",
			"name": "unit",
			"description": "The target unit.",
			"default": "oz",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "unit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Compute Ingredient Amount"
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
						"Ingredients"
					],
					"operation": [
						"Compute Ingredient Amount"
					]
				}
			}
		},
		{
			"displayName": "GET /food/ingredients/{id}/information",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Get Ingredient Information"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The ingredient id.",
			"default": 9266,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Get Ingredient Information"
					]
				}
			}
		},
		{
			"displayName": "Amount",
			"name": "amount",
			"description": "The amount of this ingredient.",
			"default": 150,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "amount",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Get Ingredient Information"
					]
				}
			}
		},
		{
			"displayName": "Unit",
			"name": "unit",
			"description": "The unit for the given amount.",
			"default": "grams",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "unit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Get Ingredient Information"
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
						"Ingredients"
					],
					"operation": [
						"Get Ingredient Information"
					]
				}
			}
		},
		{
			"displayName": "GET /food/ingredients/{id}/substitutes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Get Ingredient Substitutes By ID"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The id of the ingredient you want substitutes for.",
			"default": 1001,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Get Ingredient Substitutes By ID"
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
						"Ingredients"
					],
					"operation": [
						"Get Ingredient Substitutes By ID"
					]
				}
			}
		},
		{
			"displayName": "POST /recipes/visualizeIngredients",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Visualize Ingredients"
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
						"Ingredients"
					],
					"operation": [
						"Visualize Ingredients"
					]
				}
			}
		},
		{
			"displayName": "Language",
			"name": "language",
			"description": "The language of the input. Either 'en' or 'de'.",
			"default": "en",
			"type": "options",
			"options": [
				{
					"name": "En",
					"value": "en"
				},
				{
					"name": "De",
					"value": "de"
				}
			],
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
						"Ingredients"
					],
					"operation": [
						"Visualize Ingredients"
					]
				}
			}
		},
		{
			"displayName": "Accept",
			"name": "Accept",
			"description": "Accept header.",
			"default": "application/json",
			"type": "options",
			"options": [
				{
					"name": "Application JSON",
					"value": "application/json"
				},
				{
					"name": "Text HTML",
					"value": "text/html"
				},
				{
					"name": "Media",
					"value": "media/*"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"Accept": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Visualize Ingredients"
					]
				}
			}
		},
		{
			"displayName": "POST /recipes/visualizeIngredients<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Visualize Ingredients"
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
						"Ingredients"
					],
					"operation": [
						"Visualize Ingredients"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/{id}/ingredientWidget.png",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Ingredients By ID Image"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The recipe id.",
			"default": 1082038,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Ingredients By ID Image"
					]
				}
			}
		},
		{
			"displayName": "Measure",
			"name": "measure",
			"description": "Whether the the measures should be 'us' or 'metric'.",
			"default": "metric",
			"type": "options",
			"options": [
				{
					"name": "Us",
					"value": "us"
				},
				{
					"name": "Metric",
					"value": "metric"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "measure",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Ingredients"
					],
					"operation": [
						"Ingredients By ID Image"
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
						"Ingredients"
					],
					"operation": [
						"Ingredients By ID Image"
					]
				}
			}
		},
];
