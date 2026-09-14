import type { INodeProperties } from 'n8n-workflow';

export const productsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					]
				}
			},
			"options": [
				{
					"name": "Classify Grocery Product",
					"value": "Classify Grocery Product",
					"action": "Classify Grocery Product",
					"description": "This endpoint allows you to match a packaged food to a basic category, e.g. a specific brand of milk to the category milk.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/food/products/classify"
						}
					}
				},
				{
					"name": "Classify Grocery Product Bulk",
					"value": "Classify Grocery Product Bulk",
					"action": "Classify Grocery Product Bulk",
					"description": "Provide a set of product jsons, get back classified products.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/food/products/classifyBatch"
						}
					}
				},
				{
					"name": "Search Grocery Products",
					"value": "Search Grocery Products",
					"action": "Search Grocery Products",
					"description": "Search packaged food products, such as frozen pizza or Greek yogurt.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/products/search"
						}
					}
				},
				{
					"name": "Autocomplete Product Search",
					"value": "Autocomplete Product Search",
					"action": "Autocomplete Product Search",
					"description": "Generate suggestions for grocery products based on a (partial) query. The matches will be found by looking in the title only.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/products/suggest"
						}
					}
				},
				{
					"name": "Search Grocery Products By UPC",
					"value": "Search Grocery Products By UPC",
					"action": "Search Grocery Products by UPC",
					"description": "Get information about a packaged food using its UPC.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/products/upc/{{$parameter[\"upc\"]}}"
						}
					}
				},
				{
					"name": "Get Comparable Products",
					"value": "Get Comparable Products",
					"action": "Get Comparable Products",
					"description": "Find comparable products to the given one.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/products/upc/{{$parameter[\"upc\"]}}/comparable"
						}
					}
				},
				{
					"name": "Get Product Information",
					"value": "Get Product Information",
					"action": "Get Product Information",
					"description": "Use a product id to get full information about a product, such as ingredients, nutrition, etc. The nutritional information is per serving.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/products/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Product Nutrition Label Widget",
					"value": "Product Nutrition Label Widget",
					"action": "Product Nutrition Label Widget",
					"description": "Get a product's nutrition label as an HTML widget.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/products/{{$parameter[\"id\"]}}/nutritionLabel"
						}
					}
				},
				{
					"name": "Product Nutrition Label Image",
					"value": "Product Nutrition Label Image",
					"action": "Product Nutrition Label Image",
					"description": "Get a product's nutrition label as an image.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/products/{{$parameter[\"id\"]}}/nutritionLabel.png"
						}
					}
				},
				{
					"name": "Visualize Product Nutrition By ID",
					"value": "Visualize Product Nutrition By ID",
					"action": "Product Nutrition by ID Widget",
					"description": "Visualize a product's nutritional information as HTML including CSS.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/products/{{$parameter[\"id\"]}}/nutritionWidget"
						}
					}
				},
				{
					"name": "Product Nutrition By ID Image",
					"value": "Product Nutrition By ID Image",
					"action": "Product Nutrition by ID Image",
					"description": "Visualize a product's nutritional information as an image.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/food/products/{{$parameter[\"id\"]}}/nutritionWidget.png"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /food/products/classify",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"Classify Grocery Product"
					]
				}
			}
		},
		{
			"displayName": "Locale",
			"name": "locale",
			"description": "The display name of the returned category, supported is en_US (for American English) and en_GB (for British English).",
			"default": "en_US",
			"type": "options",
			"options": [
				{
					"name": "En US",
					"value": "en_US"
				},
				{
					"name": "En GB",
					"value": "en_GB"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "locale",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"Classify Grocery Product"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Plu Code",
			"name": "plu_code",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "plu_code",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"Classify Grocery Product"
					]
				}
			}
		},
		{
			"required": true,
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
						"Products"
					],
					"operation": [
						"Classify Grocery Product"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Upc",
			"name": "upc",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "upc",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"Classify Grocery Product"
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
						"Products"
					],
					"operation": [
						"Classify Grocery Product"
					]
				}
			}
		},
		{
			"displayName": "POST /food/products/classifyBatch",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"Classify Grocery Product Bulk"
					]
				}
			}
		},
		{
			"displayName": "Locale",
			"name": "locale",
			"description": "The display name of the returned category, supported is en_US (for American English) and en_GB (for British English).",
			"default": "en_US",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "locale",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"Classify Grocery Product Bulk"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "json",
			"default": "{}",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"Classify Grocery Product Bulk"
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
						"Products"
					],
					"operation": [
						"Classify Grocery Product Bulk"
					]
				}
			}
		},
		{
			"displayName": "GET /food/products/search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"Search Grocery Products"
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
						"Products"
					],
					"operation": [
						"Search Grocery Products"
					]
				}
			}
		},
		{
			"displayName": "Min Calories",
			"name": "minCalories",
			"description": "The minimum amount of calories the product must have.",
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
						"Products"
					],
					"operation": [
						"Search Grocery Products"
					]
				}
			}
		},
		{
			"displayName": "Max Calories",
			"name": "maxCalories",
			"description": "The maximum amount of calories the product can have.",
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
						"Products"
					],
					"operation": [
						"Search Grocery Products"
					]
				}
			}
		},
		{
			"displayName": "Min Carbs",
			"name": "minCarbs",
			"description": "The minimum amount of carbohydrates in grams the product must have.",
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
						"Products"
					],
					"operation": [
						"Search Grocery Products"
					]
				}
			}
		},
		{
			"displayName": "Max Carbs",
			"name": "maxCarbs",
			"description": "The maximum amount of carbohydrates in grams the product can have.",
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
						"Products"
					],
					"operation": [
						"Search Grocery Products"
					]
				}
			}
		},
		{
			"displayName": "Min Protein",
			"name": "minProtein",
			"description": "The minimum amount of protein in grams the product must have.",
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
						"Products"
					],
					"operation": [
						"Search Grocery Products"
					]
				}
			}
		},
		{
			"displayName": "Max Protein",
			"name": "maxProtein",
			"description": "The maximum amount of protein in grams the product can have.",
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
						"Products"
					],
					"operation": [
						"Search Grocery Products"
					]
				}
			}
		},
		{
			"displayName": "Min Fat",
			"name": "minFat",
			"description": "The minimum amount of fat in grams the product must have.",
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
						"Products"
					],
					"operation": [
						"Search Grocery Products"
					]
				}
			}
		},
		{
			"displayName": "Max Fat",
			"name": "maxFat",
			"description": "The maximum amount of fat in grams the product can have.",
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
						"Products"
					],
					"operation": [
						"Search Grocery Products"
					]
				}
			}
		},
		{
			"displayName": "Add Product Information",
			"name": "addProductInformation",
			"description": "If set to true, you get more information about the products returned.",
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
					"property": "addProductInformation",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"Search Grocery Products"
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
						"Products"
					],
					"operation": [
						"Search Grocery Products"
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
						"Products"
					],
					"operation": [
						"Search Grocery Products"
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
						"Products"
					],
					"operation": [
						"Search Grocery Products"
					]
				}
			}
		},
		{
			"displayName": "GET /food/products/suggest",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"Autocomplete Product Search"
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
						"Products"
					],
					"operation": [
						"Autocomplete Product Search"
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
						"Products"
					],
					"operation": [
						"Autocomplete Product Search"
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
						"Products"
					],
					"operation": [
						"Autocomplete Product Search"
					]
				}
			}
		},
		{
			"displayName": "GET /food/products/upc/{upc}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"Search Grocery Products By UPC"
					]
				}
			}
		},
		{
			"displayName": "Upc",
			"name": "upc",
			"required": true,
			"description": "The product's UPC.",
			"default": 41631000564,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"Search Grocery Products By UPC"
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
						"Products"
					],
					"operation": [
						"Search Grocery Products By UPC"
					]
				}
			}
		},
		{
			"displayName": "GET /food/products/upc/{upc}/comparable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"Get Comparable Products"
					]
				}
			}
		},
		{
			"displayName": "Upc",
			"name": "upc",
			"required": true,
			"description": "The UPC of the product for which you want to find comparable products.",
			"default": 33698816271,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"Get Comparable Products"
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
						"Products"
					],
					"operation": [
						"Get Comparable Products"
					]
				}
			}
		},
		{
			"displayName": "GET /food/products/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"Get Product Information"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The id of the packaged food.",
			"default": 22347,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"Get Product Information"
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
						"Products"
					],
					"operation": [
						"Get Product Information"
					]
				}
			}
		},
		{
			"displayName": "GET /food/products/{id}/nutritionLabel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"Product Nutrition Label Widget"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The product id.",
			"default": 22347,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"Product Nutrition Label Widget"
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
						"Products"
					],
					"operation": [
						"Product Nutrition Label Widget"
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
						"Products"
					],
					"operation": [
						"Product Nutrition Label Widget"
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
						"Products"
					],
					"operation": [
						"Product Nutrition Label Widget"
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
						"Products"
					],
					"operation": [
						"Product Nutrition Label Widget"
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
						"Products"
					],
					"operation": [
						"Product Nutrition Label Widget"
					]
				}
			}
		},
		{
			"displayName": "GET /food/products/{id}/nutritionLabel.png",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"Product Nutrition Label Image"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The product id.",
			"default": 22347,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"Product Nutrition Label Image"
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
						"Products"
					],
					"operation": [
						"Product Nutrition Label Image"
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
						"Products"
					],
					"operation": [
						"Product Nutrition Label Image"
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
						"Products"
					],
					"operation": [
						"Product Nutrition Label Image"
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
						"Products"
					],
					"operation": [
						"Product Nutrition Label Image"
					]
				}
			}
		},
		{
			"displayName": "GET /food/products/{id}/nutritionWidget",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"Visualize Product Nutrition By ID"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The id of the product.",
			"default": 7657,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"Visualize Product Nutrition By ID"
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
						"Products"
					],
					"operation": [
						"Visualize Product Nutrition By ID"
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
						"Products"
					],
					"operation": [
						"Visualize Product Nutrition By ID"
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
						"Products"
					],
					"operation": [
						"Visualize Product Nutrition By ID"
					]
				}
			}
		},
		{
			"displayName": "GET /food/products/{id}/nutritionWidget.png",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"Product Nutrition By ID Image"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The id of the product.",
			"default": 7657,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"Product Nutrition By ID Image"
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
						"Products"
					],
					"operation": [
						"Product Nutrition By ID Image"
					]
				}
			}
		},
];
