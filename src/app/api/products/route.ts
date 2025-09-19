import { NextRequest, NextResponse } from 'next/server';
import { ProductModel, CreateProductData } from '@/lib/productModel';

// GET /api/products - Get all products
export async function GET() {
  try {
    const products = ProductModel.getAll();
    return NextResponse.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

// POST /api/products - Create a new product
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, cost, currency, rating, manufacturer, manufactured_in, efficiency, lifetime, maintenance_cost, footprint, nevi_eligible, documents }: CreateProductData = body;

    if (!name || cost === undefined) {
      return NextResponse.json(
        { error: 'Name and cost are required' },
        { status: 400 }
      );
    }

    if (cost < 0) {
      return NextResponse.json(
        { error: 'Cost must be a positive number' },
        { status: 400 }
      );
    }

    if (maintenance_cost !== undefined && maintenance_cost < 0) {
      return NextResponse.json(
        { error: 'Maintenance cost must be a non-negative number' },
        { status: 400 }
      );
    }

    const product = ProductModel.create({ 
      name, 
      cost, 
      currency, 
      rating, 
      manufacturer, 
      manufactured_in, 
      efficiency, 
      lifetime, 
      maintenance_cost, 
      footprint, 
      nevi_eligible: !!nevi_eligible, 
      documents 
    });
    return NextResponse.json(product, { status: 201 });
  } catch (error: any) {
    console.error('Error creating product:', error);
    
    return NextResponse.json(
      { error: 'Failed to create product' },
      { status: 500 }
    );
  }
}