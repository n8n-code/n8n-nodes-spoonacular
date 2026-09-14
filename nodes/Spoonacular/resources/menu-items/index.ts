import type { INodeProperties } from 'n8n-workflow';

export const menuItemsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Menu Items"
					]
				}
			},
			"options": [
				{
					"name": "Search Menu Items",
					"value": "Search Menu Items",
					"action": "Search Menu Items",
					"description": "Search over 115,000 menu items from over 800 fast food and chain restaurants. For example, McDonald's Big Mac or Starbucks Mocha.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/menuItems/search"
						}
					}
				},
				{
					"name": "Autocomplete Menu Item Search",
					"value": "Autocomplete Menu Item Search",
					"action": "Autocomplete Menu Item Search",
					"description": "Generate suggestions for menu items based on a (partial) query. The matches will be found by looking in the title only.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/menuItems/suggest"
						}
					}
				},
				{
					"name": "Get Menu Item Information",
					"value": "Get Menu Item Information",
					"action": "Get Menu Item Information",
					"description": "Use a menu item id to get all available information about a menu item, such as nutrition.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/menuItems/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Menu Item Nutrition Label Widget",
					"value": "Menu Item Nutrition Label Widget",
					"action": "Menu Item Nutrition Label Widget",
					"description": "Visualize a menu item's nutritional label information as HTML including CSS.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/menuItems/{{$parameter[\"id\"]}}/nutritionLabel"
						}
					}
				},
				{
					"name": "Menu Item Nutrition Label Image",
					"value": "Menu Item Nutrition Label Image",
					"action": "Menu Item Nutrition Label Image",
					"description": "Visualize a menu item's nutritional label information as an image.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/menuItems/{{$parameter[\"id\"]}}/nutritionLabel.png"
						}
					}
				},
				{
					"name": "Visualize Menu Item Nutrition By ID",
					"value": "Visualize Menu Item Nutrition By ID",
					"action": "Menu Item Nutrition by ID Widget",
					"description": "Visualize a menu item's nutritional information as HTML including CSS.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/menuItems/{{$parameter[\"id\"]}}/nutritionWidget"
						}
					}
				},
				{
					"name": "Menu Item Nutrition By ID Image",
					"value": "Menu Item Nutrition By ID Image",
					"action": "Menu Item Nutrition by ID Image",
					"description": "Visualize a menu item's nutritional information as HTML including CSS.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/menuItems/{{$parameter[\"id\"]}}/nutritionWidget.png"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /food/menuItems/search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Menu Items"
					],
					"operation": [
						"Search Menu Items"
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
						"Menu Items"
					],
					"operation": [
						"Search Menu Items"
					]
				}
			}
		},
		{
			"displayName": "Min Calories",
			"name": "minCalories",
			"description": "The minimum amount of calories the menu item must have.",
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
						"Menu Items"
					],
					"operation": [
						"Search Menu Items"
					]
				}
			}
		},
		{
			"displayName": "Max Calories",
			"name": "maxCalories",
			"description": "The maximum amount of calories the menu item can have.",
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
						"Menu Items"
					],
					"operation": [
						"Search Menu Items"
					]
				}
			}
		},
		{
			"displayName": "Min Carbs",
			"name": "minCarbs",
			"description": "The minimum amount of carbohydrates in grams the menu item must have.",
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
						"Menu Items"
					],
					"operation": [
						"Search Menu Items"
					]
				}
			}
		},
		{
			"displayName": "Max Carbs",
			"name": "maxCarbs",
			"description": "The maximum amount of carbohydrates in grams the menu item can have.",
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
						"Menu Items"
					],
					"operation": [
						"Search Menu Items"
					]
				}
			}
		},
		{
			"displayName": "Min Protein",
			"name": "minProtein",
			"description": "The minimum amount of protein in grams the menu item must have.",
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
						"Menu Items"
					],
					"operation": [
						"Search Menu Items"
					]
				}
			}
		},
		{
			"displayName": "Max Protein",
			"name": "maxProtein",
			"description": "The maximum amount of protein in grams the menu item can have.",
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
						"Menu Items"
					],
					"operation": [
						"Search Menu Items"
					]
				}
			}
		},
		{
			"displayName": "Min Fat",
			"name": "minFat",
			"description": "The minimum amount of fat in grams the menu item must have.",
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
						"Menu Items"
					],
					"operation": [
						"Search Menu Items"
					]
				}
			}
		},
		{
			"displayName": "Max Fat",
			"name": "maxFat",
			"description": "The maximum amount of fat in grams the menu item can have.",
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
						"Menu Items"
					],
					"operation": [
						"Search Menu Items"
					]
				}
			}
		},
		{
			"displayName": "Add Menu Item Information",
			"name": "addMenuItemInformation",
			"description": "If set to true, you get more information about the menu items returned.",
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
					"property": "addMenuItemInformation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Menu Items"
					],
					"operation": [
						"Search Menu Items"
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
						"Menu Items"
					],
					"operation": [
						"Search Menu Items"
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
						"Menu Items"
					],
					"operation": [
						"Search Menu Items"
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
						"Menu Items"
					],
					"operation": [
						"Search Menu Items"
					]
				}
			}
		},
		{
			"displayName": "GET /food/menuItems/suggest",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Menu Items"
					],
					"operation": [
						"Autocomplete Menu Item Search"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"required": true,
			"description": "The (partial) search query.",
			"default": "chicke",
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
						"Menu Items"
					],
					"operation": [
						"Autocomplete Menu Item Search"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"description": "The number of results to return (between 1 and 25).",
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
						"Menu Items"
					],
					"operation": [
						"Autocomplete Menu Item Search"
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
						"Menu Items"
					],
					"operation": [
						"Autocomplete Menu Item Search"
					]
				}
			}
		},
		{
			"displayName": "GET /food/menuItems/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Menu Items"
					],
					"operation": [
						"Get Menu Item Information"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The menu item id.",
			"default": 424571,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Menu Items"
					],
					"operation": [
						"Get Menu Item Information"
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
						"Menu Items"
					],
					"operation": [
						"Get Menu Item Information"
					]
				}
			}
		},
		{
			"displayName": "GET /food/menuItems/{id}/nutritionLabel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Menu Items"
					],
					"operation": [
						"Menu Item Nutrition Label Widget"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The menu item id.",
			"default": 342313,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Menu Items"
					],
					"operation": [
						"Menu Item Nutrition Label Widget"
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
						"Menu Items"
					],
					"operation": [
						"Menu Item Nutrition Label Widget"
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
						"Menu Items"
					],
					"operation": [
						"Menu Item Nutrition Label Widget"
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
						"Menu Items"
					],
					"operation": [
						"Menu Item Nutrition Label Widget"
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
						"Menu Items"
					],
					"operation": [
						"Menu Item Nutrition Label Widget"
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
						"Menu Items"
					],
					"operation": [
						"Menu Item Nutrition Label Widget"
					]
				}
			}
		},
		{
			"displayName": "GET /food/menuItems/{id}/nutritionLabel.png",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Menu Items"
					],
					"operation": [
						"Menu Item Nutrition Label Image"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The menu item id.",
			"default": 342313,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Menu Items"
					],
					"operation": [
						"Menu Item Nutrition Label Image"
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
						"Menu Items"
					],
					"operation": [
						"Menu Item Nutrition Label Image"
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
						"Menu Items"
					],
					"operation": [
						"Menu Item Nutrition Label Image"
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
						"Menu Items"
					],
					"operation": [
						"Menu Item Nutrition Label Image"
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
						"Menu Items"
					],
					"operation": [
						"Menu Item Nutrition Label Image"
					]
				}
			}
		},
		{
			"displayName": "GET /food/menuItems/{id}/nutritionWidget",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Menu Items"
					],
					"operation": [
						"Visualize Menu Item Nutrition By ID"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The menu item id.",
			"default": 1003464,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Menu Items"
					],
					"operation": [
						"Visualize Menu Item Nutrition By ID"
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
						"Menu Items"
					],
					"operation": [
						"Visualize Menu Item Nutrition By ID"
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
						"Menu Items"
					],
					"operation": [
						"Visualize Menu Item Nutrition By ID"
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
						"Menu Items"
					],
					"operation": [
						"Visualize Menu Item Nutrition By ID"
					]
				}
			}
		},
		{
			"displayName": "GET /food/menuItems/{id}/nutritionWidget.png",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Menu Items"
					],
					"operation": [
						"Menu Item Nutrition By ID Image"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The menu item id.",
			"default": 424571,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Menu Items"
					],
					"operation": [
						"Menu Item Nutrition By ID Image"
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
						"Menu Items"
					],
					"operation": [
						"Menu Item Nutrition By ID Image"
					]
				}
			}
		},
];
