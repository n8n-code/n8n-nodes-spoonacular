import type { INodeProperties } from 'n8n-workflow';

export const recipesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					]
				}
			},
			"options": [
				{
					"name": "Compute Glycemic Load",
					"value": "Compute Glycemic Load",
					"action": "Compute Glycemic Load",
					"description": "Retrieve the glycemic index for a list of ingredients and compute the individual and total glycemic load.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/food/ingredients/glycemicLoad"
						}
					}
				},
				{
					"name": "Analyze Recipe Instructions",
					"value": "Analyze Recipe Instructions",
					"action": "Analyze Recipe Instructions",
					"description": "This endpoint allows you to break down instructions into atomic steps. Furthermore, each step will contain the ingredients and equipment required. Additionally, all ingredients and equipment from the recipe's instructions will be extracted independently of the step they're used in.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/recipes/analyzeInstructions"
						}
					}
				},
				{
					"name": "Autocomplete Recipe Search",
					"value": "Autocomplete Recipe Search",
					"action": "Autocomplete Recipe Search",
					"description": "Autocomplete a partial input to suggest possible recipe names.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/autocomplete"
						}
					}
				},
				{
					"name": "Search Recipes",
					"value": "Search Recipes",
					"action": "Search Recipes",
					"description": "Search through hundreds of thousands of recipes using advanced filtering and ranking. NOTE: This method combines searching by query, by ingredients, and by nutrients into one endpoint.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/complexSearch"
						}
					}
				},
				{
					"name": "Convert Amounts",
					"value": "Convert Amounts",
					"action": "Convert Amounts",
					"description": "Convert amounts like \"2 cups of flour to grams\".",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/convert"
						}
					}
				},
				{
					"name": "Classify Cuisine",
					"value": "Classify Cuisine",
					"action": "Classify Cuisine",
					"description": "Classify the recipe's cuisine.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/recipes/cuisine"
						}
					}
				},
				{
					"name": "Extract Recipe From Website",
					"value": "Extract Recipe From Website",
					"action": "Extract Recipe from Website",
					"description": "This endpoint lets you extract recipe data such as title, ingredients, and instructions from any properly formatted Website.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/extract"
						}
					}
				},
				{
					"name": "Search Recipes By Ingredients",
					"value": "Search Recipes By Ingredients",
					"action": "Search Recipes by Ingredients",
					"description": "\nEver wondered what recipes you can cook with the ingredients you have in your fridge or pantry? This endpoint lets you find recipes that either maximize the usage of ingredients you have at hand (pre shopping) or minimize the ingredients that you don't currently have (post shopping).\n        ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/findByIngredients"
						}
					}
				},
				{
					"name": "Search Recipes By Nutrients",
					"value": "Search Recipes By Nutrients",
					"action": "Search Recipes by Nutrients",
					"description": "Find a set of recipes that adhere to the given nutritional limits. You may set limits for macronutrients (calories, protein, fat, and carbohydrate) and/or many micronutrients.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/findByNutrients"
						}
					}
				},
				{
					"name": "Guess Nutrition By Dish Name",
					"value": "Guess Nutrition By Dish Name",
					"action": "Guess Nutrition by Dish Name",
					"description": "Estimate the macronutrients of a dish based on its title.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/guessNutrition"
						}
					}
				},
				{
					"name": "Get Recipe Information Bulk",
					"value": "Get Recipe Information Bulk",
					"action": "Get Recipe Information Bulk",
					"description": "Get information about multiple recipes at once. This is equivalent to calling the Get Recipe Information endpoint multiple times, but faster.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/informationBulk"
						}
					}
				},
				{
					"name": "Parse Ingredients",
					"value": "Parse Ingredients",
					"action": "Parse Ingredients",
					"description": "Extract an ingredient from plain text.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/recipes/parseIngredients"
						}
					}
				},
				{
					"name": "Analyze A Recipe Search Query",
					"value": "Analyze A Recipe Search Query",
					"action": "Analyze a Recipe Search Query",
					"description": "Parse a recipe search query to find out its intention.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/queries/analyze"
						}
					}
				},
				{
					"name": "Quick Answer",
					"value": "Quick Answer",
					"action": "Quick Answer",
					"description": "Answer a nutrition related natural language question.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/quickAnswer"
						}
					}
				},
				{
					"name": "Get Random Recipes",
					"value": "Get Random Recipes",
					"action": "Get Random Recipes",
					"description": "Find random (popular) recipes. If you need to filter recipes by diet, nutrition etc. you might want to consider using the complex recipe search endpoint and set the sort request parameter to random.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/random"
						}
					}
				},
				{
					"name": "Visualize Equipment",
					"value": "Visualize Equipment",
					"action": "Equipment Widget",
					"description": "Visualize the equipment used to make a recipe.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/recipes/visualizeEquipment"
						}
					}
				},
				{
					"name": "Visualize Recipe Nutrition",
					"value": "Visualize Recipe Nutrition",
					"action": "Recipe Nutrition Widget",
					"description": "Visualize a recipe's nutritional information as HTML including CSS.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/recipes/visualizeNutrition"
						}
					}
				},
				{
					"name": "Visualize Price Breakdown",
					"value": "Visualize Price Breakdown",
					"action": "Price Breakdown Widget",
					"description": "Visualize the price breakdown of a recipe.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/recipes/visualizePriceEstimator"
						}
					}
				},
				{
					"name": "Create Recipe Card",
					"value": "Create Recipe Card",
					"action": "Create Recipe Card",
					"description": "Generate a recipe card for a recipe.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/recipes/visualizeRecipe"
						}
					}
				},
				{
					"name": "Visualize Recipe Taste",
					"value": "Visualize Recipe Taste",
					"action": "Recipe Taste Widget",
					"description": "Visualize a recipe's taste information as HTML including CSS. You can play around with that endpoint!",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/recipes/visualizeTaste"
						}
					}
				},
				{
					"name": "Get Analyzed Recipe Instructions",
					"value": "Get Analyzed Recipe Instructions",
					"action": "Get Analyzed Recipe Instructions",
					"description": "Get an analyzed breakdown of a recipe's instructions. Each step is enriched with the ingredients and equipment required.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/{{$parameter[\"id\"]}}/analyzedInstructions"
						}
					}
				},
				{
					"name": "Visualize Recipe Equipment By ID",
					"value": "Visualize Recipe Equipment By ID",
					"action": "Equipment by ID Widget",
					"description": "Visualize a recipe's equipment list.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/{{$parameter[\"id\"]}}/equipmentWidget"
						}
					}
				},
				{
					"name": "Get Recipe Equipment By ID",
					"value": "Get Recipe Equipment By ID",
					"action": "Equipment by ID",
					"description": "Get a recipe's equipment list.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/{{$parameter[\"id\"]}}/equipmentWidget.json"
						}
					}
				},
				{
					"name": "Equipment By ID Image",
					"value": "Equipment By ID Image",
					"action": "Equipment by ID Image",
					"description": "Visualize a recipe's equipment list as an image.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/{{$parameter[\"id\"]}}/equipmentWidget.png"
						}
					}
				},
				{
					"name": "Get Recipe Information",
					"value": "Get Recipe Information",
					"action": "Get Recipe Information",
					"description": "Use a recipe id to get full information about a recipe, such as ingredients, nutrition, diet and allergen information, etc.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/{{$parameter[\"id\"]}}/information"
						}
					}
				},
				{
					"name": "Visualize Recipe Ingredients By ID",
					"value": "Visualize Recipe Ingredients By ID",
					"action": "Ingredients by ID Widget",
					"description": "Visualize a recipe's ingredient list.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/{{$parameter[\"id\"]}}/ingredientWidget"
						}
					}
				},
				{
					"name": "Get Recipe Ingredients By ID",
					"value": "Get Recipe Ingredients By ID",
					"action": "Ingredients by ID",
					"description": "Get a recipe's ingredient list.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/{{$parameter[\"id\"]}}/ingredientWidget.json"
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
				},
				{
					"name": "Recipe Nutrition Label Widget",
					"value": "Recipe Nutrition Label Widget",
					"action": "Recipe Nutrition Label Widget",
					"description": "Get a recipe's nutrition label as an HTML widget.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/{{$parameter[\"id\"]}}/nutritionLabel"
						}
					}
				},
				{
					"name": "Recipe Nutrition Label Image",
					"value": "Recipe Nutrition Label Image",
					"action": "Recipe Nutrition Label Image",
					"description": "Get a recipe's nutrition label as an image.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/{{$parameter[\"id\"]}}/nutritionLabel.png"
						}
					}
				},
				{
					"name": "Visualize Recipe Nutrition By ID",
					"value": "Visualize Recipe Nutrition By ID",
					"action": "Recipe Nutrition by ID Widget",
					"description": "Visualize a recipe's nutritional information as HTML including CSS.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/{{$parameter[\"id\"]}}/nutritionWidget"
						}
					}
				},
				{
					"name": "Get Recipe Nutrition Widget By ID",
					"value": "Get Recipe Nutrition Widget By ID",
					"action": "Nutrition by ID",
					"description": "Get a recipe's nutrition data.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/{{$parameter[\"id\"]}}/nutritionWidget.json"
						}
					}
				},
				{
					"name": "Recipe Nutrition By ID Image",
					"value": "Recipe Nutrition By ID Image",
					"action": "Recipe Nutrition by ID Image",
					"description": "Visualize a recipe's nutritional information as an image.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/{{$parameter[\"id\"]}}/nutritionWidget.png"
						}
					}
				},
				{
					"name": "Visualize Recipe Price Breakdown By ID",
					"value": "Visualize Recipe Price Breakdown By ID",
					"action": "Price Breakdown by ID Widget",
					"description": "Visualize a recipe's price breakdown.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/{{$parameter[\"id\"]}}/priceBreakdownWidget"
						}
					}
				},
				{
					"name": "Get Recipe Price Breakdown By ID",
					"value": "Get Recipe Price Breakdown By ID",
					"action": "Price Breakdown by ID",
					"description": "Get a recipe's price breakdown data.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/{{$parameter[\"id\"]}}/priceBreakdownWidget.json"
						}
					}
				},
				{
					"name": "Price Breakdown By ID Image",
					"value": "Price Breakdown By ID Image",
					"action": "Price Breakdown by ID Image",
					"description": "Visualize a recipe's price breakdown.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/{{$parameter[\"id\"]}}/priceBreakdownWidget.png"
						}
					}
				},
				{
					"name": "Get Similar Recipes",
					"value": "Get Similar Recipes",
					"action": "Get Similar Recipes",
					"description": "Find recipes which are similar to the given one.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/{{$parameter[\"id\"]}}/similar"
						}
					}
				},
				{
					"name": "Summarize Recipe",
					"value": "Summarize Recipe",
					"action": "Summarize Recipe",
					"description": "Automatically generate a short description that summarizes key information about the recipe.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/{{$parameter[\"id\"]}}/summary"
						}
					}
				},
				{
					"name": "Visualize Recipe Taste By ID",
					"value": "Visualize Recipe Taste By ID",
					"action": "Recipe Taste by ID Widget",
					"description": "Get a recipe's taste. The tastes supported are sweet, salty, sour, bitter, savory, and fatty.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/{{$parameter[\"id\"]}}/tasteWidget"
						}
					}
				},
				{
					"name": "Get Recipe Taste By ID",
					"value": "Get Recipe Taste By ID",
					"action": "Taste by ID",
					"description": "Get a recipe's taste. The tastes supported are sweet, salty, sour, bitter, savory, and fatty.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/{{$parameter[\"id\"]}}/tasteWidget.json"
						}
					}
				},
				{
					"name": "Recipe Taste By ID Image",
					"value": "Recipe Taste By ID Image",
					"action": "Recipe Taste by ID Image",
					"description": "Get a recipe's taste as an image. The tastes supported are sweet, salty, sour, bitter, savory, and fatty.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/recipes/{{$parameter[\"id\"]}}/tasteWidget.png"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /food/ingredients/glycemicLoad",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Compute Glycemic Load"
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
						"Recipes"
					],
					"operation": [
						"Compute Glycemic Load"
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
						"Recipes"
					],
					"operation": [
						"Compute Glycemic Load"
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
						"Recipes"
					],
					"operation": [
						"Compute Glycemic Load"
					]
				}
			}
		},
		{
			"displayName": "POST /recipes/analyzeInstructions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Analyze Recipe Instructions"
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
						"Recipes"
					],
					"operation": [
						"Analyze Recipe Instructions"
					]
				}
			}
		},
		{
			"displayName": "POST /recipes/analyzeInstructions<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Analyze Recipe Instructions"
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
						"Recipes"
					],
					"operation": [
						"Analyze Recipe Instructions"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/autocomplete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Autocomplete Recipe Search"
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
						"Recipes"
					],
					"operation": [
						"Autocomplete Recipe Search"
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
						"Recipes"
					],
					"operation": [
						"Autocomplete Recipe Search"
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
						"Recipes"
					],
					"operation": [
						"Autocomplete Recipe Search"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/complexSearch",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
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
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Cuisine",
			"name": "cuisine",
			"description": "The cuisine(s) of the recipes. One or more, comma separated (will be interpreted as 'OR'). See a full list of supported cuisines.",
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
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Exclude Cuisine",
			"name": "excludeCuisine",
			"description": "The cuisine(s) the recipes must not match. One or more, comma separated (will be interpreted as 'AND'). See a full list of supported cuisines.",
			"default": "greek",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "excludeCuisine",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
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
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Intolerances",
			"name": "intolerances",
			"description": "A comma-separated list of intolerances. All recipes returned must not contain ingredients that are not suitable for people with the intolerances entered. See a full list of supported intolerances.",
			"default": "gluten",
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
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Equipment",
			"name": "equipment",
			"description": "The equipment required. Multiple values will be interpreted as 'or'. For example, value could be \"blender, frying pan, bowl\".",
			"default": "pan",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "equipment",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Include Ingredients",
			"name": "includeIngredients",
			"description": "A comma-separated list of ingredients that should/must be used in the recipes.",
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
						"Recipes"
					],
					"operation": [
						"Search Recipes"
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
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"description": "The type of recipe. See a full list of supported meal types.",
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
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Instructions Required",
			"name": "instructionsRequired",
			"description": "Whether the recipes must have instructions.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "instructionsRequired",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Fill Ingredients",
			"name": "fillIngredients",
			"description": "Add information about the ingredients and whether they are used or missing in relation to the query.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "fillIngredients",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Add Recipe Information",
			"name": "addRecipeInformation",
			"description": "If set to true, you get more information about the recipes returned.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "addRecipeInformation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Add Recipe Nutrition",
			"name": "addRecipeNutrition",
			"description": "If set to true, you get nutritional information about each recipes returned.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "addRecipeNutrition",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Author",
			"name": "author",
			"description": "The username of the recipe author.",
			"default": "coffeebean",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "author",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"description": "The tags (can be diets, meal types, cuisines, or intolerances) that the recipe must have.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Recipe Box ID",
			"name": "recipeBoxId",
			"description": "The id of the recipe box to which the search should be limited to.",
			"default": 2468,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "recipeBoxId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Title Match",
			"name": "titleMatch",
			"description": "Enter text that must be found in the title of the recipes.",
			"default": "Crock Pot",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "titleMatch",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Ready Time",
			"name": "maxReadyTime",
			"description": "The maximum time in minutes it should take to prepare and cook the recipe.",
			"default": 20,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxReadyTime",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Ignore Pantry",
			"name": "ignorePantry",
			"description": "Whether to ignore typical pantry items, such as water, salt, flour, etc.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ignorePantry",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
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
						"Recipes"
					],
					"operation": [
						"Search Recipes"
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
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Carbs",
			"name": "minCarbs",
			"description": "The minimum amount of carbohydrates in grams the recipe must have.",
			"default": 10,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minCarbs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Carbs",
			"name": "maxCarbs",
			"description": "The maximum amount of carbohydrates in grams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxCarbs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Protein",
			"name": "minProtein",
			"description": "The minimum amount of protein in grams the recipe must have.",
			"default": 10,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minProtein",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Protein",
			"name": "maxProtein",
			"description": "The maximum amount of protein in grams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxProtein",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Calories",
			"name": "minCalories",
			"description": "The minimum amount of calories the recipe must have.",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minCalories",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Calories",
			"name": "maxCalories",
			"description": "The maximum amount of calories the recipe can have.",
			"default": 800,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxCalories",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Fat",
			"name": "minFat",
			"description": "The minimum amount of fat in grams the recipe must have.",
			"default": 1,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minFat",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Fat",
			"name": "maxFat",
			"description": "The maximum amount of fat in grams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxFat",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Alcohol",
			"name": "minAlcohol",
			"description": "The minimum amount of alcohol in grams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minAlcohol",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Alcohol",
			"name": "maxAlcohol",
			"description": "The maximum amount of alcohol in grams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxAlcohol",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Caffeine",
			"name": "minCaffeine",
			"description": "The minimum amount of caffeine in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minCaffeine",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Caffeine",
			"name": "maxCaffeine",
			"description": "The maximum amount of caffeine in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxCaffeine",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Copper",
			"name": "minCopper",
			"description": "The minimum amount of copper in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minCopper",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Copper",
			"name": "maxCopper",
			"description": "The maximum amount of copper in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxCopper",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Calcium",
			"name": "minCalcium",
			"description": "The minimum amount of calcium in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minCalcium",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Calcium",
			"name": "maxCalcium",
			"description": "The maximum amount of calcium in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxCalcium",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Choline",
			"name": "minCholine",
			"description": "The minimum amount of choline in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minCholine",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Choline",
			"name": "maxCholine",
			"description": "The maximum amount of choline in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxCholine",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Cholesterol",
			"name": "minCholesterol",
			"description": "The minimum amount of cholesterol in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minCholesterol",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Cholesterol",
			"name": "maxCholesterol",
			"description": "The maximum amount of cholesterol in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxCholesterol",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Fluoride",
			"name": "minFluoride",
			"description": "The minimum amount of fluoride in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minFluoride",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Fluoride",
			"name": "maxFluoride",
			"description": "The maximum amount of fluoride in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxFluoride",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Saturated Fat",
			"name": "minSaturatedFat",
			"description": "The minimum amount of saturated fat in grams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minSaturatedFat",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Saturated Fat",
			"name": "maxSaturatedFat",
			"description": "The maximum amount of saturated fat in grams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxSaturatedFat",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Vitamin A",
			"name": "minVitaminA",
			"description": "The minimum amount of Vitamin A in IU the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minVitaminA",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Vitamin A",
			"name": "maxVitaminA",
			"description": "The maximum amount of Vitamin A in IU the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxVitaminA",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Vitamin C",
			"name": "minVitaminC",
			"description": "The minimum amount of Vitamin C milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minVitaminC",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Vitamin C",
			"name": "maxVitaminC",
			"description": "The maximum amount of Vitamin C in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxVitaminC",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Vitamin D",
			"name": "minVitaminD",
			"description": "The minimum amount of Vitamin D in micrograms the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minVitaminD",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Vitamin D",
			"name": "maxVitaminD",
			"description": "The maximum amount of Vitamin D in micrograms the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxVitaminD",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Vitamin E",
			"name": "minVitaminE",
			"description": "The minimum amount of Vitamin E in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minVitaminE",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Vitamin E",
			"name": "maxVitaminE",
			"description": "The maximum amount of Vitamin E in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxVitaminE",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Vitamin K",
			"name": "minVitaminK",
			"description": "The minimum amount of Vitamin K in micrograms the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minVitaminK",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Vitamin K",
			"name": "maxVitaminK",
			"description": "The maximum amount of Vitamin K in micrograms the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxVitaminK",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Vitamin B 1",
			"name": "minVitaminB1",
			"description": "The minimum amount of Vitamin B1 in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minVitaminB1",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Vitamin B 1",
			"name": "maxVitaminB1",
			"description": "The maximum amount of Vitamin B1 in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxVitaminB1",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Vitamin B 2",
			"name": "minVitaminB2",
			"description": "The minimum amount of Vitamin B2 in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minVitaminB2",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Vitamin B 2",
			"name": "maxVitaminB2",
			"description": "The maximum amount of Vitamin B2 in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxVitaminB2",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Vitamin B 5",
			"name": "minVitaminB5",
			"description": "The minimum amount of Vitamin B5 in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minVitaminB5",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Vitamin B 5",
			"name": "maxVitaminB5",
			"description": "The maximum amount of Vitamin B5 in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxVitaminB5",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Vitamin B 3",
			"name": "minVitaminB3",
			"description": "The minimum amount of Vitamin B3 in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minVitaminB3",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Vitamin B 3",
			"name": "maxVitaminB3",
			"description": "The maximum amount of Vitamin B3 in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxVitaminB3",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Vitamin B 6",
			"name": "minVitaminB6",
			"description": "The minimum amount of Vitamin B6 in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minVitaminB6",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Vitamin B 6",
			"name": "maxVitaminB6",
			"description": "The maximum amount of Vitamin B6 in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxVitaminB6",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Vitamin B 12",
			"name": "minVitaminB12",
			"description": "The minimum amount of Vitamin B12 in micrograms the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minVitaminB12",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Vitamin B 12",
			"name": "maxVitaminB12",
			"description": "The maximum amount of Vitamin B12 in micrograms the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxVitaminB12",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Fiber",
			"name": "minFiber",
			"description": "The minimum amount of fiber in grams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minFiber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Fiber",
			"name": "maxFiber",
			"description": "The maximum amount of fiber in grams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxFiber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Folate",
			"name": "minFolate",
			"description": "The minimum amount of folate in micrograms the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minFolate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Folate",
			"name": "maxFolate",
			"description": "The maximum amount of folate in micrograms the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxFolate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Folic Acid",
			"name": "minFolicAcid",
			"description": "The minimum amount of folic acid in micrograms the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minFolicAcid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Folic Acid",
			"name": "maxFolicAcid",
			"description": "The maximum amount of folic acid in micrograms the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxFolicAcid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Iodine",
			"name": "minIodine",
			"description": "The minimum amount of iodine in micrograms the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minIodine",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Iodine",
			"name": "maxIodine",
			"description": "The maximum amount of iodine in micrograms the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxIodine",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Iron",
			"name": "minIron",
			"description": "The minimum amount of iron in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minIron",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Iron",
			"name": "maxIron",
			"description": "The maximum amount of iron in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxIron",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Magnesium",
			"name": "minMagnesium",
			"description": "The minimum amount of magnesium in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minMagnesium",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Magnesium",
			"name": "maxMagnesium",
			"description": "The maximum amount of magnesium in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxMagnesium",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Manganese",
			"name": "minManganese",
			"description": "The minimum amount of manganese in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minManganese",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Manganese",
			"name": "maxManganese",
			"description": "The maximum amount of manganese in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxManganese",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Phosphorus",
			"name": "minPhosphorus",
			"description": "The minimum amount of phosphorus in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minPhosphorus",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Phosphorus",
			"name": "maxPhosphorus",
			"description": "The maximum amount of phosphorus in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxPhosphorus",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Potassium",
			"name": "minPotassium",
			"description": "The minimum amount of potassium in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minPotassium",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Potassium",
			"name": "maxPotassium",
			"description": "The maximum amount of potassium in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxPotassium",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Selenium",
			"name": "minSelenium",
			"description": "The minimum amount of selenium in micrograms the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minSelenium",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Selenium",
			"name": "maxSelenium",
			"description": "The maximum amount of selenium in micrograms the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxSelenium",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Sodium",
			"name": "minSodium",
			"description": "The minimum amount of sodium in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minSodium",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Sodium",
			"name": "maxSodium",
			"description": "The maximum amount of sodium in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxSodium",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Sugar",
			"name": "minSugar",
			"description": "The minimum amount of sugar in grams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minSugar",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Sugar",
			"name": "maxSugar",
			"description": "The maximum amount of sugar in grams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxSugar",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Min Zinc",
			"name": "minZinc",
			"description": "The minimum amount of zinc in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minZinc",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Max Zinc",
			"name": "maxZinc",
			"description": "The maximum amount of zinc in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxZinc",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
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
						"Recipes"
					],
					"operation": [
						"Search Recipes"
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
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "Limit License",
			"name": "limitLicense",
			"description": "Whether the recipes should have an open license that allows display with proper attribution.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "limitLicense",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes"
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
						"Recipes"
					],
					"operation": [
						"Search Recipes"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/convert",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Convert Amounts"
					]
				}
			}
		},
		{
			"displayName": "Ingredient Name",
			"name": "ingredientName",
			"required": true,
			"description": "The ingredient which you want to convert.",
			"default": "flour",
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
						"Recipes"
					],
					"operation": [
						"Convert Amounts"
					]
				}
			}
		},
		{
			"displayName": "Source Amount",
			"name": "sourceAmount",
			"required": true,
			"description": "The amount from which you want to convert, e.g. the 2.5 in \"2.5 cups of flour to grams\".",
			"default": 2.5,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "sourceAmount",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Convert Amounts"
					]
				}
			}
		},
		{
			"displayName": "Source Unit",
			"name": "sourceUnit",
			"required": true,
			"description": "The unit from which you want to convert, e.g. the grams in \"2.5 cups of flour to grams\". You can also use \"piece\", e.g. \"3.4 oz tomatoes to piece\"",
			"default": "cups",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "sourceUnit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Convert Amounts"
					]
				}
			}
		},
		{
			"displayName": "Target Unit",
			"name": "targetUnit",
			"required": true,
			"description": "The unit to which you want to convert, e.g. the grams in \"2.5 cups of flour to grams\". You can also use \"piece\", e.g. \"3.4 oz tomatoes to piece\"",
			"default": "grams",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "targetUnit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Convert Amounts"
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
						"Recipes"
					],
					"operation": [
						"Convert Amounts"
					]
				}
			}
		},
		{
			"displayName": "POST /recipes/cuisine",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Classify Cuisine"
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
						"Recipes"
					],
					"operation": [
						"Classify Cuisine"
					]
				}
			}
		},
		{
			"displayName": "POST /recipes/cuisine<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Classify Cuisine"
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
						"Recipes"
					],
					"operation": [
						"Classify Cuisine"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/extract",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Extract Recipe From Website"
					]
				}
			}
		},
		{
			"displayName": "URL",
			"name": "url",
			"required": true,
			"description": "The URL of the recipe page.",
			"default": "https://foodista.com/recipe/ZHK4KPB6/chocolate-crinkle-cookies",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "url",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Extract Recipe From Website"
					]
				}
			}
		},
		{
			"displayName": "Force Extraction",
			"name": "forceExtraction",
			"description": "If true, the extraction will be triggered whether we already know the recipe or not. Use this only if information is missing as this operation is slower.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "forceExtraction",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Extract Recipe From Website"
					]
				}
			}
		},
		{
			"displayName": "Analyze",
			"name": "analyze",
			"description": "If true, the recipe will be analyzed and classified resolving in more data such as cuisines, dish types, and more.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "analyze",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Extract Recipe From Website"
					]
				}
			}
		},
		{
			"displayName": "Include Nutrition",
			"name": "includeNutrition",
			"description": "Include nutrition data in the recipe information. Nutrition data is per serving. If you want the nutrition data for the entire recipe, just multiply by the number of servings.",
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
						"Recipes"
					],
					"operation": [
						"Extract Recipe From Website"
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
						"Recipes"
					],
					"operation": [
						"Extract Recipe From Website"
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
						"Recipes"
					],
					"operation": [
						"Extract Recipe From Website"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/findByIngredients",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Ingredients"
					]
				}
			}
		},
		{
			"displayName": "Ingredients",
			"name": "ingredients",
			"description": "A comma-separated list of ingredients that the recipes should contain.",
			"default": "carrots,tomatoes",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ingredients",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Ingredients"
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
						"Recipes"
					],
					"operation": [
						"Search Recipes By Ingredients"
					]
				}
			}
		},
		{
			"displayName": "Limit License",
			"name": "limitLicense",
			"description": "Whether the recipes should have an open license that allows display with proper attribution.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "limitLicense",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Ingredients"
					]
				}
			}
		},
		{
			"displayName": "Ranking",
			"name": "ranking",
			"description": "Whether to maximize used ingredients (1) or minimize missing ingredients (2) first.",
			"default": 1,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "ranking",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Ingredients"
					]
				}
			}
		},
		{
			"displayName": "Ignore Pantry",
			"name": "ignorePantry",
			"description": "Whether to ignore typical pantry items, such as water, salt, flour, etc.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "ignorePantry",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Ingredients"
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
						"Recipes"
					],
					"operation": [
						"Search Recipes By Ingredients"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/findByNutrients",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Carbs",
			"name": "minCarbs",
			"description": "The minimum amount of carbohydrates in grams the recipe must have.",
			"default": 10,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minCarbs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Carbs",
			"name": "maxCarbs",
			"description": "The maximum amount of carbohydrates in grams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxCarbs",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Protein",
			"name": "minProtein",
			"description": "The minimum amount of protein in grams the recipe must have.",
			"default": 10,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minProtein",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Protein",
			"name": "maxProtein",
			"description": "The maximum amount of protein in grams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxProtein",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Calories",
			"name": "minCalories",
			"description": "The minimum amount of calories the recipe must have.",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minCalories",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Calories",
			"name": "maxCalories",
			"description": "The maximum amount of calories the recipe can have.",
			"default": 800,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxCalories",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Fat",
			"name": "minFat",
			"description": "The minimum amount of fat in grams the recipe must have.",
			"default": 1,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minFat",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Fat",
			"name": "maxFat",
			"description": "The maximum amount of fat in grams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxFat",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Alcohol",
			"name": "minAlcohol",
			"description": "The minimum amount of alcohol in grams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minAlcohol",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Alcohol",
			"name": "maxAlcohol",
			"description": "The maximum amount of alcohol in grams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxAlcohol",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Caffeine",
			"name": "minCaffeine",
			"description": "The minimum amount of caffeine in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minCaffeine",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Caffeine",
			"name": "maxCaffeine",
			"description": "The maximum amount of caffeine in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxCaffeine",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Copper",
			"name": "minCopper",
			"description": "The minimum amount of copper in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minCopper",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Copper",
			"name": "maxCopper",
			"description": "The maximum amount of copper in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxCopper",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Calcium",
			"name": "minCalcium",
			"description": "The minimum amount of calcium in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minCalcium",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Calcium",
			"name": "maxCalcium",
			"description": "The maximum amount of calcium in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxCalcium",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Choline",
			"name": "minCholine",
			"description": "The minimum amount of choline in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minCholine",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Choline",
			"name": "maxCholine",
			"description": "The maximum amount of choline in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxCholine",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Cholesterol",
			"name": "minCholesterol",
			"description": "The minimum amount of cholesterol in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minCholesterol",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Cholesterol",
			"name": "maxCholesterol",
			"description": "The maximum amount of cholesterol in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxCholesterol",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Fluoride",
			"name": "minFluoride",
			"description": "The minimum amount of fluoride in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minFluoride",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Fluoride",
			"name": "maxFluoride",
			"description": "The maximum amount of fluoride in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxFluoride",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Saturated Fat",
			"name": "minSaturatedFat",
			"description": "The minimum amount of saturated fat in grams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minSaturatedFat",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Saturated Fat",
			"name": "maxSaturatedFat",
			"description": "The maximum amount of saturated fat in grams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxSaturatedFat",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Vitamin A",
			"name": "minVitaminA",
			"description": "The minimum amount of Vitamin A in IU the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minVitaminA",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Vitamin A",
			"name": "maxVitaminA",
			"description": "The maximum amount of Vitamin A in IU the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxVitaminA",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Vitamin C",
			"name": "minVitaminC",
			"description": "The minimum amount of Vitamin C in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minVitaminC",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Vitamin C",
			"name": "maxVitaminC",
			"description": "The maximum amount of Vitamin C in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxVitaminC",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Vitamin D",
			"name": "minVitaminD",
			"description": "The minimum amount of Vitamin D in micrograms the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minVitaminD",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Vitamin D",
			"name": "maxVitaminD",
			"description": "The maximum amount of Vitamin D in micrograms the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxVitaminD",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Vitamin E",
			"name": "minVitaminE",
			"description": "The minimum amount of Vitamin E in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minVitaminE",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Vitamin E",
			"name": "maxVitaminE",
			"description": "The maximum amount of Vitamin E in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxVitaminE",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Vitamin K",
			"name": "minVitaminK",
			"description": "The minimum amount of Vitamin K in micrograms the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minVitaminK",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Vitamin K",
			"name": "maxVitaminK",
			"description": "The maximum amount of Vitamin K in micrograms the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxVitaminK",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Vitamin B 1",
			"name": "minVitaminB1",
			"description": "The minimum amount of Vitamin B1 in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minVitaminB1",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Vitamin B 1",
			"name": "maxVitaminB1",
			"description": "The maximum amount of Vitamin B1 in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxVitaminB1",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Vitamin B 2",
			"name": "minVitaminB2",
			"description": "The minimum amount of Vitamin B2 in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minVitaminB2",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Vitamin B 2",
			"name": "maxVitaminB2",
			"description": "The maximum amount of Vitamin B2 in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxVitaminB2",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Vitamin B 5",
			"name": "minVitaminB5",
			"description": "The minimum amount of Vitamin B5 in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minVitaminB5",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Vitamin B 5",
			"name": "maxVitaminB5",
			"description": "The maximum amount of Vitamin B5 in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxVitaminB5",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Vitamin B 3",
			"name": "minVitaminB3",
			"description": "The minimum amount of Vitamin B3 in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minVitaminB3",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Vitamin B 3",
			"name": "maxVitaminB3",
			"description": "The maximum amount of Vitamin B3 in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxVitaminB3",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Vitamin B 6",
			"name": "minVitaminB6",
			"description": "The minimum amount of Vitamin B6 in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minVitaminB6",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Vitamin B 6",
			"name": "maxVitaminB6",
			"description": "The maximum amount of Vitamin B6 in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxVitaminB6",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Vitamin B 12",
			"name": "minVitaminB12",
			"description": "The minimum amount of Vitamin B12 in micrograms the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minVitaminB12",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Vitamin B 12",
			"name": "maxVitaminB12",
			"description": "The maximum amount of Vitamin B12 in micrograms the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxVitaminB12",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Fiber",
			"name": "minFiber",
			"description": "The minimum amount of fiber in grams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minFiber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Fiber",
			"name": "maxFiber",
			"description": "The maximum amount of fiber in grams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxFiber",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Folate",
			"name": "minFolate",
			"description": "The minimum amount of folate in micrograms the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minFolate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Folate",
			"name": "maxFolate",
			"description": "The maximum amount of folate in micrograms the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxFolate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Folic Acid",
			"name": "minFolicAcid",
			"description": "The minimum amount of folic acid in micrograms the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minFolicAcid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Folic Acid",
			"name": "maxFolicAcid",
			"description": "The maximum amount of folic acid in micrograms the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxFolicAcid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Iodine",
			"name": "minIodine",
			"description": "The minimum amount of iodine in micrograms the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minIodine",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Iodine",
			"name": "maxIodine",
			"description": "The maximum amount of iodine in micrograms the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxIodine",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Iron",
			"name": "minIron",
			"description": "The minimum amount of iron in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minIron",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Iron",
			"name": "maxIron",
			"description": "The maximum amount of iron in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxIron",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Magnesium",
			"name": "minMagnesium",
			"description": "The minimum amount of magnesium in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minMagnesium",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Magnesium",
			"name": "maxMagnesium",
			"description": "The maximum amount of magnesium in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxMagnesium",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Manganese",
			"name": "minManganese",
			"description": "The minimum amount of manganese in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minManganese",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Manganese",
			"name": "maxManganese",
			"description": "The maximum amount of manganese in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxManganese",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Phosphorus",
			"name": "minPhosphorus",
			"description": "The minimum amount of phosphorus in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minPhosphorus",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Phosphorus",
			"name": "maxPhosphorus",
			"description": "The maximum amount of phosphorus in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxPhosphorus",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Potassium",
			"name": "minPotassium",
			"description": "The minimum amount of potassium in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minPotassium",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Potassium",
			"name": "maxPotassium",
			"description": "The maximum amount of potassium in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxPotassium",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Selenium",
			"name": "minSelenium",
			"description": "The minimum amount of selenium in micrograms the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minSelenium",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Selenium",
			"name": "maxSelenium",
			"description": "The maximum amount of selenium in micrograms the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxSelenium",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Sodium",
			"name": "minSodium",
			"description": "The minimum amount of sodium in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minSodium",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Sodium",
			"name": "maxSodium",
			"description": "The maximum amount of sodium in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxSodium",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Sugar",
			"name": "minSugar",
			"description": "The minimum amount of sugar in grams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minSugar",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Sugar",
			"name": "maxSugar",
			"description": "The maximum amount of sugar in grams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxSugar",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Min Zinc",
			"name": "minZinc",
			"description": "The minimum amount of zinc in milligrams the recipe must have.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minZinc",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Max Zinc",
			"name": "maxZinc",
			"description": "The maximum amount of zinc in milligrams the recipe can have.",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxZinc",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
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
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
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
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Random",
			"name": "random",
			"description": "If true, every request will give you a random set of recipes within the requested limits.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "random",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "Limit License",
			"name": "limitLicense",
			"description": "Whether the recipes should have an open license that allows display with proper attribution.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "limitLicense",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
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
						"Recipes"
					],
					"operation": [
						"Search Recipes By Nutrients"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/guessNutrition",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Guess Nutrition By Dish Name"
					]
				}
			}
		},
		{
			"displayName": "Title",
			"name": "title",
			"required": true,
			"description": "The title of the dish.",
			"default": "Spaghetti Aglio et Olio",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "title",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Guess Nutrition By Dish Name"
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
						"Recipes"
					],
					"operation": [
						"Guess Nutrition By Dish Name"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/informationBulk",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Get Recipe Information Bulk"
					]
				}
			}
		},
		{
			"displayName": "Ids",
			"name": "ids",
			"required": true,
			"description": "A comma-separated list of recipe ids.",
			"default": "715538,716429",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ids",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Get Recipe Information Bulk"
					]
				}
			}
		},
		{
			"displayName": "Include Nutrition",
			"name": "includeNutrition",
			"description": "Include nutrition data in the recipe information. Nutrition data is per serving. If you want the nutrition data for the entire recipe, just multiply by the number of servings.",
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
						"Recipes"
					],
					"operation": [
						"Get Recipe Information Bulk"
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
						"Recipes"
					],
					"operation": [
						"Get Recipe Information Bulk"
					]
				}
			}
		},
		{
			"displayName": "POST /recipes/parseIngredients",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Parse Ingredients"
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
						"Recipes"
					],
					"operation": [
						"Parse Ingredients"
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
						"Recipes"
					],
					"operation": [
						"Parse Ingredients"
					]
				}
			}
		},
		{
			"displayName": "POST /recipes/parseIngredients<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Parse Ingredients"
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
						"Recipes"
					],
					"operation": [
						"Parse Ingredients"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/queries/analyze",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Analyze A Recipe Search Query"
					]
				}
			}
		},
		{
			"displayName": "Q",
			"name": "q",
			"required": true,
			"description": "The recipe search query.",
			"default": "salmon with fusilli and no nuts",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "q",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Analyze A Recipe Search Query"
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
						"Recipes"
					],
					"operation": [
						"Analyze A Recipe Search Query"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/quickAnswer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Quick Answer"
					]
				}
			}
		},
		{
			"displayName": "Q",
			"name": "q",
			"required": true,
			"description": "The nutrition related question.",
			"default": "How much vitamin c is in 2 apples?",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "q",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Quick Answer"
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
						"Recipes"
					],
					"operation": [
						"Quick Answer"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/random",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Get Random Recipes"
					]
				}
			}
		},
		{
			"displayName": "Limit License",
			"name": "limitLicense",
			"description": "Whether the recipes should have an open license that allows display with proper attribution.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "limitLicense",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Get Random Recipes"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"description": "The tags (can be diets, meal types, cuisines, or intolerances) that the recipe must have.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tags",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Get Random Recipes"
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
						"Recipes"
					],
					"operation": [
						"Get Random Recipes"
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
						"Recipes"
					],
					"operation": [
						"Get Random Recipes"
					]
				}
			}
		},
		{
			"displayName": "POST /recipes/visualizeEquipment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Visualize Equipment"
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
						"Recipes"
					],
					"operation": [
						"Visualize Equipment"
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
						"Recipes"
					],
					"operation": [
						"Visualize Equipment"
					]
				}
			}
		},
		{
			"displayName": "POST /recipes/visualizeEquipment<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Visualize Equipment"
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
						"Recipes"
					],
					"operation": [
						"Visualize Equipment"
					]
				}
			}
		},
		{
			"displayName": "POST /recipes/visualizeNutrition",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Nutrition"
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
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Nutrition"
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
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Nutrition"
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
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Nutrition"
					]
				}
			}
		},
		{
			"displayName": "POST /recipes/visualizeNutrition<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Nutrition"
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
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Nutrition"
					]
				}
			}
		},
		{
			"displayName": "POST /recipes/visualizePriceEstimator",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Visualize Price Breakdown"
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
						"Recipes"
					],
					"operation": [
						"Visualize Price Breakdown"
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
						"Recipes"
					],
					"operation": [
						"Visualize Price Breakdown"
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
						"Recipes"
					],
					"operation": [
						"Visualize Price Breakdown"
					]
				}
			}
		},
		{
			"displayName": "POST /recipes/visualizePriceEstimator<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Visualize Price Breakdown"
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
						"Recipes"
					],
					"operation": [
						"Visualize Price Breakdown"
					]
				}
			}
		},
		{
			"displayName": "POST /recipes/visualizeRecipe",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Create Recipe Card"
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
						"Recipes"
					],
					"operation": [
						"Create Recipe Card"
					]
				}
			}
		},
		{
			"displayName": "POST /recipes/visualizeRecipe<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Create Recipe Card"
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
						"Recipes"
					],
					"operation": [
						"Create Recipe Card"
					]
				}
			}
		},
		{
			"displayName": "POST /recipes/visualizeTaste",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Taste"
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
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Taste"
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
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Taste"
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
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Taste"
					]
				}
			}
		},
		{
			"displayName": "Normalize",
			"name": "normalize",
			"description": "Whether to normalize to the strongest taste.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "normalize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Taste"
					]
				}
			}
		},
		{
			"displayName": "Rgb",
			"name": "rgb",
			"description": "Red, green, blue values for the chart color.",
			"default": "75,192,192",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "rgb",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Taste"
					]
				}
			}
		},
		{
			"displayName": "POST /recipes/visualizeTaste<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Taste"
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
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Taste"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/{id}/analyzedInstructions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Get Analyzed Recipe Instructions"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The recipe id.",
			"default": 324694,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Get Analyzed Recipe Instructions"
					]
				}
			}
		},
		{
			"displayName": "Step Breakdown",
			"name": "stepBreakdown",
			"description": "Whether to break down the recipe steps even more.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "stepBreakdown",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Get Analyzed Recipe Instructions"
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
						"Recipes"
					],
					"operation": [
						"Get Analyzed Recipe Instructions"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/{id}/equipmentWidget",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Equipment By ID"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The recipe id.",
			"default": 44860,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Equipment By ID"
					]
				}
			}
		},
		{
			"displayName": "Default CSS",
			"name": "defaultCss",
			"description": "Whether the default CSS should be added to the response.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "defaultCss",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Equipment By ID"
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
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Equipment By ID"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/{id}/equipmentWidget.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Get Recipe Equipment By ID"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The recipe id.",
			"default": 1003464,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Get Recipe Equipment By ID"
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
						"Recipes"
					],
					"operation": [
						"Get Recipe Equipment By ID"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/{id}/equipmentWidget.png",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Equipment By ID Image"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The recipe id.",
			"default": 44860,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Equipment By ID Image"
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
						"Recipes"
					],
					"operation": [
						"Equipment By ID Image"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/{id}/information",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Get Recipe Information"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The id of the recipe.",
			"default": 716429,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Get Recipe Information"
					]
				}
			}
		},
		{
			"displayName": "Include Nutrition",
			"name": "includeNutrition",
			"description": "Include nutrition data in the recipe information. Nutrition data is per serving. If you want the nutrition data for the entire recipe, just multiply by the number of servings.",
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
						"Recipes"
					],
					"operation": [
						"Get Recipe Information"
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
						"Recipes"
					],
					"operation": [
						"Get Recipe Information"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/{id}/ingredientWidget",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Ingredients By ID"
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
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Ingredients By ID"
					]
				}
			}
		},
		{
			"displayName": "Default CSS",
			"name": "defaultCss",
			"description": "Whether the default CSS should be added to the response.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "defaultCss",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Ingredients By ID"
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
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Ingredients By ID"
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
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Ingredients By ID"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/{id}/ingredientWidget.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Get Recipe Ingredients By ID"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The recipe id.",
			"default": 1003464,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Get Recipe Ingredients By ID"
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
						"Recipes"
					],
					"operation": [
						"Get Recipe Ingredients By ID"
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
						"Recipes"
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
						"Recipes"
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
						"Recipes"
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
						"Recipes"
					],
					"operation": [
						"Ingredients By ID Image"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/{id}/nutritionLabel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Recipe Nutrition Label Widget"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The recipe id.",
			"default": 641166,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Recipe Nutrition Label Widget"
					]
				}
			}
		},
		{
			"displayName": "Default CSS",
			"name": "defaultCss",
			"description": "Whether the default CSS should be added to the response.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "defaultCss",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Recipe Nutrition Label Widget"
					]
				}
			}
		},
		{
			"displayName": "Show Optional Nutrients",
			"name": "showOptionalNutrients",
			"description": "Whether to show optional nutrients.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "showOptionalNutrients",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Recipe Nutrition Label Widget"
					]
				}
			}
		},
		{
			"displayName": "Show Zero Values",
			"name": "showZeroValues",
			"description": "Whether to show zero values.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "showZeroValues",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Recipe Nutrition Label Widget"
					]
				}
			}
		},
		{
			"displayName": "Show Ingredients",
			"name": "showIngredients",
			"description": "Whether to show a list of ingredients.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "showIngredients",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Recipe Nutrition Label Widget"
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
						"Recipes"
					],
					"operation": [
						"Recipe Nutrition Label Widget"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/{id}/nutritionLabel.png",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Recipe Nutrition Label Image"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The recipe id.",
			"default": 641166,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Recipe Nutrition Label Image"
					]
				}
			}
		},
		{
			"displayName": "Show Optional Nutrients",
			"name": "showOptionalNutrients",
			"description": "Whether to show optional nutrients.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "showOptionalNutrients",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Recipe Nutrition Label Image"
					]
				}
			}
		},
		{
			"displayName": "Show Zero Values",
			"name": "showZeroValues",
			"description": "Whether to show zero values.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "showZeroValues",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Recipe Nutrition Label Image"
					]
				}
			}
		},
		{
			"displayName": "Show Ingredients",
			"name": "showIngredients",
			"description": "Whether to show a list of ingredients.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "showIngredients",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Recipe Nutrition Label Image"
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
						"Recipes"
					],
					"operation": [
						"Recipe Nutrition Label Image"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/{id}/nutritionWidget",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Nutrition By ID"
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
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Nutrition By ID"
					]
				}
			}
		},
		{
			"displayName": "Default CSS",
			"name": "defaultCss",
			"description": "Whether the default CSS should be added to the response.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "defaultCss",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Nutrition By ID"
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
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Nutrition By ID"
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
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Nutrition By ID"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/{id}/nutritionWidget.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Get Recipe Nutrition Widget By ID"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The recipe id.",
			"default": 1003464,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Get Recipe Nutrition Widget By ID"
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
						"Recipes"
					],
					"operation": [
						"Get Recipe Nutrition Widget By ID"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/{id}/nutritionWidget.png",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Recipe Nutrition By ID Image"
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
						"Recipes"
					],
					"operation": [
						"Recipe Nutrition By ID Image"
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
						"Recipes"
					],
					"operation": [
						"Recipe Nutrition By ID Image"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/{id}/priceBreakdownWidget",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Price Breakdown By ID"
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
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Price Breakdown By ID"
					]
				}
			}
		},
		{
			"displayName": "Default CSS",
			"name": "defaultCss",
			"description": "Whether the default CSS should be added to the response.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "defaultCss",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Price Breakdown By ID"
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
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Price Breakdown By ID"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/{id}/priceBreakdownWidget.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Get Recipe Price Breakdown By ID"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The recipe id.",
			"default": 1003464,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Get Recipe Price Breakdown By ID"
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
						"Recipes"
					],
					"operation": [
						"Get Recipe Price Breakdown By ID"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/{id}/priceBreakdownWidget.png",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Price Breakdown By ID Image"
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
						"Recipes"
					],
					"operation": [
						"Price Breakdown By ID Image"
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
						"Recipes"
					],
					"operation": [
						"Price Breakdown By ID Image"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/{id}/similar",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Get Similar Recipes"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The id of the source recipe for which similar recipes should be found.",
			"default": 715538,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Get Similar Recipes"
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
						"Recipes"
					],
					"operation": [
						"Get Similar Recipes"
					]
				}
			}
		},
		{
			"displayName": "Limit License",
			"name": "limitLicense",
			"description": "Whether the recipes should have an open license that allows display with proper attribution.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "limitLicense",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Get Similar Recipes"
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
						"Recipes"
					],
					"operation": [
						"Get Similar Recipes"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/{id}/summary",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Summarize Recipe"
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
						"Recipes"
					],
					"operation": [
						"Summarize Recipe"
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
						"Recipes"
					],
					"operation": [
						"Summarize Recipe"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/{id}/tasteWidget",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Taste By ID"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The recipe id.",
			"default": 69095,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Taste By ID"
					]
				}
			}
		},
		{
			"displayName": "Normalize",
			"name": "normalize",
			"description": "Whether to normalize to the strongest taste.",
			"default": true,
			"type": "options",
			"options": [
				{
					"name": "True",
					"value": true
				},
				{
					"name": "False",
					"value": false
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "normalize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Taste By ID"
					]
				}
			}
		},
		{
			"displayName": "Rgb",
			"name": "rgb",
			"description": "Red, green, blue values for the chart color.",
			"default": "75,192,192",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "rgb",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Taste By ID"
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
						"Recipes"
					],
					"operation": [
						"Visualize Recipe Taste By ID"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/{id}/tasteWidget.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Get Recipe Taste By ID"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The recipe id.",
			"default": 69095,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Get Recipe Taste By ID"
					]
				}
			}
		},
		{
			"displayName": "Normalize",
			"name": "normalize",
			"description": "Normalize to the strongest taste.",
			"default": true,
			"type": "options",
			"options": [
				{
					"name": "False",
					"value": false
				},
				{
					"name": "True",
					"value": true
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "normalize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Get Recipe Taste By ID"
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
						"Recipes"
					],
					"operation": [
						"Get Recipe Taste By ID"
					]
				}
			}
		},
		{
			"displayName": "GET /recipes/{id}/tasteWidget.png",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Recipe Taste By ID Image"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The recipe id.",
			"default": 69095,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Recipe Taste By ID Image"
					]
				}
			}
		},
		{
			"displayName": "Normalize",
			"name": "normalize",
			"description": "Normalize to the strongest taste.",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "normalize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Recipe Taste By ID Image"
					]
				}
			}
		},
		{
			"displayName": "Rgb",
			"name": "rgb",
			"description": "Red, green, blue values for the chart color.",
			"default": "75,192,192",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "rgb",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Recipes"
					],
					"operation": [
						"Recipe Taste By ID Image"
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
						"Recipes"
					],
					"operation": [
						"Recipe Taste By ID Image"
					]
				}
			}
		},
];
