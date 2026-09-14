import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { ingredientsDescription } from './resources/ingredients';
import { mealPlanningDescription } from './resources/meal-planning';
import { menuItemsDescription } from './resources/menu-items';
import { miscDescription } from './resources/misc';
import { productsDescription } from './resources/products';
import { recipesDescription } from './resources/recipes';
import { wineDescription } from './resources/wine';
import { defaultDescription } from './resources/default';

export class Spoonacular implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Spoonacular',
                name: 'N8nDevSpoonacular',
                icon: { light: 'file:./spoonacular.svg', dark: 'file:./spoonacular.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Spoonacular API: recipes, ingredients, food products, menu items, restaurants.',
                defaults: { name: 'Spoonacular' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevSpoonacularApi',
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
					"name": "Ingredients",
					"value": "Ingredients",
					"description": ""
				},
				{
					"name": "Meal Planning",
					"value": "Meal Planning",
					"description": ""
				},
				{
					"name": "Menu Items",
					"value": "Menu Items",
					"description": ""
				},
				{
					"name": "Misc",
					"value": "Misc",
					"description": ""
				},
				{
					"name": "Products",
					"value": "Products",
					"description": ""
				},
				{
					"name": "Recipes",
					"value": "Recipes",
					"description": ""
				},
				{
					"name": "Wine",
					"value": "Wine",
					"description": ""
				},
				{
					"name": "Default",
					"value": "Default",
					"description": ""
				}
			],
			"default": ""
		},
		...ingredientsDescription,
		...mealPlanningDescription,
		...menuItemsDescription,
		...miscDescription,
		...productsDescription,
		...recipesDescription,
		...wineDescription,
		...defaultDescription
                ],
        };
}
