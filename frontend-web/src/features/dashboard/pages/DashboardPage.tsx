import PageHeader from "@/shared/components/common/PageHeader";
import ChartCard from "@/shared/components/common/ChartCard";
import DataTable, { type Column } from "@/shared/components/common/DataTable";
import Badge from "@/shared/components/common/Badge";
import StatsCard from "@/features/dashboard/components/StatsCard";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import { ShoppingCart, Package, Wallet, TrendingUp } from "lucide-react";

type RecentSale = {
  invoice: string;
  customer: string;
  amount: string;
};

type LowStockItem = {
  product: string;
  quantity: string;
  status: string;
};

const salesTrend = [
  {
    day: "Mon",
    sales: 12000,
  },
  {
    day: "Tue",
    sales: 18000,
  },
  {
    day: "Wed",
    sales: 15000,
  },
  {
    day: "Thu",
    sales: 22000,
  },
  {
    day: "Fri",
    sales: 30000,
  },
  {
    day: "Sat",
    sales: 28000,
  },
  {
    day: "Sun",
    sales: 35000,
  },
];

const categorySales = [
  {
    name: "Vegetables",
    value: 45,
  },

  {
    name: "Fruits",
    value: 30,
  },

  {
    name: "Others",
    value: 25,
  },
];

const recentSales: RecentSale[] = [
  {
    invoice: "INV-1001",
    customer: "Walk-in Customer",
    amount: "Rs. 2500",
  },

  {
    invoice: "INV-1002",
    customer: "Ali",
    amount: "Rs. 4200",
  },
];

const lowStock: LowStockItem[] = [
  {
    product: "Tomato",
    quantity: "5 kg",
    status: "Low",
  },

  {
    product: "Apple",
    quantity: "3 kg",
    status: "Low",
  },
];

function DashboardPage() {
  const salesColumns: Column<RecentSale>[] = [
    {
      header: "Invoice",
      accessor: "invoice",
    },

    {
      header: "Customer",
      accessor: "customer",
    },

    {
      header: "Amount",
      accessor: "amount",
    },
  ];

  const stockColumns: Column<LowStockItem>[] = [
    {
      header: "Product",
      accessor: "product",
    },

    {
      header: "Quantity",
      accessor: "quantity",
    },

    {
      header: "Status",

      accessor: "status",

      render: () => <Badge variant="warning">Low Stock</Badge>,
    },
  ];

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Business overview and daily activities"
      />

      {/* KPI Cards */}

      <div
        className="
        grid
        gap-5
        sm:grid-cols-2
        xl:grid-cols-4
      "
      >
        <StatsCard
          title="Today's Sales"
          value="Rs. 125,000"
          change="12% from yesterday"
          icon={<TrendingUp size={22} />}
        />

        <StatsCard
          title="Today's Profit"
          value="Rs. 35,000"
          change="8% from yesterday"
          icon={<Wallet size={22} />}
        />

        <StatsCard
          title="Low Stock Items"
          value="12"
          change="Needs attention"
          positive={false}
          icon={<Package size={22} />}
        />

        <StatsCard
          title="Pending Payments"
          value="Rs. 18,500"
          change="5 invoices"
          icon={<ShoppingCart size={22} />}
        />
      </div>

      {/* Charts */}

      <div
        className="
  mt-6

  grid
  gap-6

  xl:grid-cols-2
 "
      >
        <ChartCard title="Sales Trend" description="Last 7 days">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesTrend}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="day" />

              <YAxis />

              <Tooltip />

              <Line type="monotone" dataKey="sales" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Sales By Category" description="Current month">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categorySales}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
              >
                {categorySales.map((item, index) => (
                  <Cell key={index} />
                ))}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Tables */}

      <div
        className="
  mt-6

  grid
  gap-6

  xl:grid-cols-2
 "
      >
        <div>
          <h2
            className="
 mb-3
 text-lg
 font-semibold
 "
          >
            Recent Sales
          </h2>

          <DataTable columns={salesColumns} data={recentSales} />
        </div>

        <div>
          <h2
            className="
 mb-3
 text-lg
 font-semibold
 "
          >
            Low Stock
          </h2>

          <DataTable columns={stockColumns} data={lowStock} />
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
