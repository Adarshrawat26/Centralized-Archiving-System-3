import { useState } from "react";
import { Button } from "@/app/components/ui/button";
import { Checkbox } from "@/app/components/ui/checkbox";
import { Badge } from "@/app/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
} from "@/app/components/ui/dropdown-menu";
import {
  ChevronDown,
  ChevronUp,
  ChevronsUpDown,
  Download,
  Settings2,
  FileText,
  Filter,
  X,
  CheckCircle2,
  XCircle,
  Trash2,
  MoreHorizontal,
} from "lucide-react";
import { cn } from "@/app/components/ui/utils";

export interface Column<T> {
  id: string;
  label: string;
  accessor: (item: T) => any;
  sortable?: boolean;
  filterable?: boolean;
  visible?: boolean;
  render?: (value: any, item: T) => React.ReactNode;
  width?: string;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  onBulkAction?: (action: string, selectedIds: string[]) => void;
  getItemId: (item: T) => string;
  itemsPerPage?: number;
  enableBulkSelect?: boolean;
  enableColumnCustomization?: boolean;
  enableExport?: boolean;
  enableFilters?: boolean;
  bulkActions?: { label: string; value: string; icon?: React.ComponentType<any> }[];
}

export function DataTable<T>({
  data,
  columns: initialColumns,
  onBulkAction,
  getItemId,
  itemsPerPage = 10,
  enableBulkSelect = true,
  enableColumnCustomization = true,
  enableExport = true,
  enableFilters = true,
  bulkActions = [],
}: DataTableProps<T>) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [columns, setColumns] = useState(initialColumns);
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<Record<string, string>>({});

  // Filtering
  const filteredData = data.filter((item) => {
    return Object.entries(filters).every(([columnId, filterValue]) => {
      if (!filterValue) return true;
      const column = columns.find((col) => col.id === columnId);
      if (!column) return true;
      const value = column.accessor(item);
      return String(value).toLowerCase().includes(filterValue.toLowerCase());
    });
  });

  // Sorting
  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortColumn) return 0;
    const column = columns.find((col) => col.id === sortColumn);
    if (!column) return 0;

    const aValue = column.accessor(a);
    const bValue = column.accessor(b);

    if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
    if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
    return 0;
  });

  // Pagination
  const totalPages = Math.ceil(sortedData.length / itemsPerPage);
  const paginatedData = sortedData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const visibleColumns = columns.filter((col) => col.visible !== false);

  const handleSort = (columnId: string) => {
    if (sortColumn === columnId) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(columnId);
      setSortDirection("asc");
    }
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(new Set(paginatedData.map(getItemId)));
    } else {
      setSelectedIds(new Set());
    }
  };

  const handleSelectItem = (id: string, checked: boolean) => {
    const newSelected = new Set(selectedIds);
    if (checked) {
      newSelected.add(id);
    } else {
      newSelected.delete(id);
    }
    setSelectedIds(newSelected);
  };

  const handleBulkAction = (action: string) => {
    if (onBulkAction) {
      onBulkAction(action, Array.from(selectedIds));
      setSelectedIds(new Set());
    }
  };

  const handleExport = (format: string) => {
    const exportData = selectedIds.size > 0 
      ? sortedData.filter(item => selectedIds.has(getItemId(item)))
      : sortedData;

    if (format === "csv") {
      const headers = visibleColumns.map(col => col.label).join(",");
      const rows = exportData.map(item => 
        visibleColumns.map(col => {
          const value = col.accessor(item);
          return `"${String(value).replace(/"/g, '""')}"`;
        }).join(",")
      );
      const csv = [headers, ...rows].join("\n");
      downloadFile(csv, "export.csv", "text/csv");
    } else if (format === "json") {
      const json = JSON.stringify(exportData, null, 2);
      downloadFile(json, "export.json", "application/json");
    }
  };

  const downloadFile = (content: string, filename: string, type: string) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  const toggleColumnVisibility = (columnId: string) => {
    setColumns(
      columns.map((col) =>
        col.id === columnId ? { ...col, visible: col.visible === false ? true : false } : col
      )
    );
  };

  const allSelected = paginatedData.length > 0 && paginatedData.every((item) => selectedIds.has(getItemId(item)));
  const someSelected = paginatedData.some((item) => selectedIds.has(getItemId(item))) && !allSelected;

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {selectedIds.size > 0 && (
            <>
              <div className="text-sm text-gray-600">
                {selectedIds.size} selected
              </div>
              {bulkActions.length > 0 && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm" className="border-gray-300 h-8">
                      <MoreHorizontal className="h-4 w-4 mr-2" />
                      Bulk Actions
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="border-gray-200">
                    {bulkActions.map((action) => {
                      const Icon = action.icon;
                      return (
                        <DropdownMenuItem
                          key={action.value}
                          onClick={() => handleBulkAction(action.value)}
                        >
                          {Icon && <Icon className="h-4 w-4 mr-2" />}
                          {action.label}
                        </DropdownMenuItem>
                      );
                    })}
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
              <Button
                variant="ghost"
                size="sm"
                className="h-8 text-gray-600"
                onClick={() => setSelectedIds(new Set())}
              >
                <X className="h-4 w-4 mr-1" />
                Clear
              </Button>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          {enableFilters && Object.keys(filters).length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="h-8 text-gray-600"
              onClick={() => setFilters({})}
            >
              <X className="h-4 w-4 mr-1" />
              Clear Filters
            </Button>
          )}

          {enableColumnCustomization && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="border-gray-300 h-8">
                  <Settings2 className="h-4 w-4 mr-2" />
                  Columns
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="border-gray-200 w-48">
                <DropdownMenuLabel className="text-xs text-gray-500">
                  Toggle Columns
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {columns.map((column) => (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    checked={column.visible !== false}
                    onCheckedChange={() => toggleColumnVisibility(column.id)}
                  >
                    {column.label}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {enableExport && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="border-gray-300 h-8">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="border-gray-200">
                <DropdownMenuLabel className="text-xs text-gray-500">
                  {selectedIds.size > 0 
                    ? `Export ${selectedIds.size} selected items`
                    : `Export all ${sortedData.length} items`}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => handleExport("csv")}>
                  <FileText className="h-4 w-4 mr-2" />
                  CSV Format
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleExport("json")}>
                  <FileText className="h-4 w-4 mr-2" />
                  JSON Format
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>

      {/* Active Filters */}
      {enableFilters && Object.keys(filters).length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-gray-500">Active filters:</span>
          {Object.entries(filters).map(([columnId, value]) => {
            const column = columns.find((col) => col.id === columnId);
            return (
              <Badge key={columnId} variant="outline" className="gap-1">
                <span className="text-xs">{column?.label}: {value}</span>
                <button
                  onClick={() => {
                    const newFilters = { ...filters };
                    delete newFilters[columnId];
                    setFilters(newFilters);
                  }}
                  className="ml-1 hover:text-black"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            );
          })}
        </div>
      )}

      {/* Table */}
      <div className="border border-gray-200 rounded-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                {enableBulkSelect && (
                  <th className="w-12 px-4 py-3">
                    <Checkbox
                      checked={allSelected}
                      indeterminate={someSelected || undefined}
                      onCheckedChange={handleSelectAll}
                    />
                  </th>
                )}
                {visibleColumns.map((column) => (
                  <th
                    key={column.id}
                    className={cn(
                      "px-4 py-3 text-left text-xs font-normal text-gray-600",
                      column.width
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <span>{column.label}</span>
                      {column.sortable !== false && (
                        <button
                          onClick={() => handleSort(column.id)}
                          className="hover:text-black transition-colors"
                        >
                          {sortColumn === column.id ? (
                            sortDirection === "asc" ? (
                              <ChevronUp className="h-4 w-4" />
                            ) : (
                              <ChevronDown className="h-4 w-4" />
                            )
                          ) : (
                            <ChevronsUpDown className="h-4 w-4 text-gray-400" />
                          )}
                        </button>
                      )}
                      {column.filterable !== false && enableFilters && (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <button className="hover:text-[#E85D31] transition-colors">
                              <Filter className={cn(
                                "h-4 w-4",
                                filters[column.id] ? "text-[#E85D31]" : "text-gray-400"
                              )} />
                            </button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="start" className="border-gray-200 w-56">
                            <div className="p-2">
                              <input
                                type="text"
                                placeholder={`Filter ${column.label}...`}
                                value={filters[column.id] || ""}
                                onChange={(e) =>
                                  setFilters({ ...filters, [column.id]: e.target.value })
                                }
                                className="w-full px-2 py-1 text-sm border border-gray-300 rounded-sm focus:outline-none focus:border-black"
                              />
                            </div>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedData.map((item) => {
                const itemId = getItemId(item);
                const isSelected = selectedIds.has(itemId);

                return (
                  <tr
                    key={itemId}
                    className={cn(
                      "hover:bg-gray-50 transition-colors",
                      isSelected && "bg-gray-50"
                    )}
                  >
                    {enableBulkSelect && (
                      <td className="px-4 py-3">
                        <Checkbox
                          checked={isSelected}
                          onCheckedChange={(checked) =>
                            handleSelectItem(itemId, checked as boolean)
                          }
                        />
                      </td>
                    )}
                    {visibleColumns.map((column) => {
                      const value = column.accessor(item);
                      return (
                        <td key={column.id} className="px-4 py-3 text-sm">
                          {column.render ? column.render(value, item) : value}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {paginatedData.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <p className="text-sm">No data to display</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
            {Math.min(currentPage * itemsPerPage, sortedData.length)} of{" "}
            {sortedData.length} results
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="border-gray-300 h-8"
            >
              Previous
            </Button>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentPage(page)}
                  className={cn(
                    "h-8 w-8 p-0",
                    currentPage === page
                      ? "bg-black hover:bg-gray-800"
                      : "border-gray-300"
                  )}
                >
                  {page}
                </Button>
              ))}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="border-gray-300 h-8"
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}