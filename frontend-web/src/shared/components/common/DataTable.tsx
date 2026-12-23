import type { ReactNode } from "react";

export type Column<T> = {
  header: string;
  accessor: keyof T;
  render?: (value: T[keyof T], row: T) => ReactNode;
};

export type DataTableProps<T> = {
  columns: Column<T>[];
  data: T[];
  rowKey?: (row: T) => React.Key;
};

function DataTable<T>({ columns, data }: DataTableProps<T>) {
  return (
    <div
      className="
        overflow-hidden
        rounded-2xl
        border
        bg-white
        shadow-sm
      "
    >
      <div className="overflow-x-auto">
        <table
          className="
            w-full
            text-sm
          "
        >
          <thead>
            <tr
              className="
                border-b
                bg-gray-50
                text-left
                text-gray-500
              "
            >
              {columns.map((column) => (
                <th
                  key={String(column.accessor)}
                  className="
                    px-5
                    py-3
                    font-medium
                  "
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {data.map((row, index) => (
              <tr
                key={index}
                className="
                  border-b
                  last:border-none
                  hover:bg-gray-50
                "
              >
                {columns.map((column) => (
                  <td
                    key={String(column.accessor)}
                    className="
                      px-5
                      py-3
                    "
                  >
                    {column.render
                      ? column.render(row[column.accessor], row)
                      : String(row[column.accessor])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DataTable;
