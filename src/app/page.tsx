'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { UserGroupIcon, CubeIcon, ChartBarIcon, PlusIcon } from '@heroicons/react/24/outline';

interface DashboardStats {
  totalUsers: number;
  totalProducts: number;
  recentActivity: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    totalProducts: 0,
    recentActivity: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch users count
        const usersResponse = await fetch('/api/users');
        const users = await usersResponse.json();
        
        // Fetch products count
        const productsResponse = await fetch('/api/products');
        const products = await productsResponse.json();

        setStats({
          totalUsers: users.length,
          totalProducts: products.length,
          recentActivity: users.length + products.length,
        });
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statsCards = [
    {
      name: 'Total Users',
      value: stats.totalUsers,
      icon: UserGroupIcon,
      color: 'bg-blue-500',
      href: '/users',
    },
    {
      name: 'Total Products',
      value: stats.totalProducts,
      icon: CubeIcon,
      color: 'bg-green-500',
      href: '/products',
    },
    {
      name: 'Total Items',
      value: stats.recentActivity,
      icon: ChartBarIcon,
      color: 'bg-purple-500',
      href: '#',
    },
  ];

  const quickActions = [
    {
      name: 'Add New User',
      description: 'Create a new user account',
      href: '/users',
      icon: UserGroupIcon,
      color: 'bg-blue-600 hover:bg-blue-700',
    },
    {
      name: 'Add New Product',
      description: 'Add a product to the catalog',
      href: '/products',
      icon: CubeIcon,
      color: 'bg-green-600 hover:bg-green-700',
    },
  ];

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="mt-2 text-gray-600">
            Welcome to your admin panel. Manage users, products, and view analytics.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {statsCards.map((card) => (
            <Link
              key={card.name}
              href={card.href}
              className="bg-white overflow-hidden shadow rounded-lg hover:shadow-lg transition-shadow duration-200"
            >
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className={`${card.color} p-3 rounded-md`}>
                      <card.icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        {card.name}
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        {isLoading ? '...' : card.value}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
              Quick Actions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {quickActions.map((action) => (
                <Link
                  key={action.name}
                  href={action.href}
                  className={`${action.color} text-white p-4 rounded-lg transition-colors duration-200 group`}
                >
                  <div className="flex items-center">
                    <action.icon className="h-6 w-6 mr-3" />
                    <div>
                      <h4 className="font-medium">{action.name}</h4>
                      <p className="text-sm opacity-90">{action.description}</p>
                    </div>
                    <PlusIcon className="h-5 w-5 ml-auto group-hover:scale-110 transition-transform duration-200" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity Section (placeholder) */}
        <div className="mt-8 bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
              Recent Activity
            </h3>
            <div className="text-center py-4">
              <p className="text-gray-500">
                Activity feed will be implemented as the system grows.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
