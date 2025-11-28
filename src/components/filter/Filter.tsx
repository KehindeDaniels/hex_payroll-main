import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PopoverContent } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useDepartments } from "@/services/queries";
import { useCallback } from "react";

const TableFilter = ({ filters, setFilters, onApplyFilters, clearFilters }: {
    filters: { first_name: string; designation: string; status: string; department_id: string };
    setFilters: React.Dispatch<React.SetStateAction<typeof filters>>;
    onApplyFilters: () => void;
    clearFilters: () => void;
}) => {
    const handleFilterChange = useCallback((key: keyof typeof filters, value: string) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
    }, [setFilters]);

    const { data, isSuccess } = useDepartments();
    const departments = data?.data.results

    return (

        <PopoverContent className="w-[400px] p-4 h-fit">
            <div className="grid grid-cols-1 gap-3">
                {/* First Name Filter */}
                {/* <div>
                    <label className="text-sm font-medium">First Name</label>
                    <Input
                        type="text"
                        className="focus:border-none"
                        placeholder="Enter first name"
                        value={filters.first_name}
                        onChange={(e) => handleFilterChange("first_name", e.target.value)}
                    />
                </div> */}

                {/* Designation filter */}
                <div>
                    <label className="text-sm font-medium">Designation</label>
                    <Input
                        className="focus:border-none"
                        placeholder="Enter designation"
                        value={filters.designation}
                        onChange={(e) => handleFilterChange("designation", e.target.value)}
                    />
                </div>

                {/* Status Filter */}
                <div>
                    <label className="text-sm font-medium">Status</label>
                    <Select
                        onValueChange={(value) => handleFilterChange("status", value)}
                        value={filters.status || ""}
                    >
                        <SelectTrigger className="h-[50px]">
                            <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="ACTIVE">ACTIVE</SelectItem>
                            <SelectItem value="INACTIVE">INACTIVE</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Department Filter */}
                {/* <div>
                    <label className="text-sm font-medium">Department</label>
                    <Select
                        onValueChange={(value) => handleFilterChange("department_id", value)}
                        value={filters.department_id || ""}
                    >
                        <SelectTrigger className="h-[50px]">
                            <SelectValue placeholder="Select Department" />
                        </SelectTrigger>
                        <SelectContent
                            className='bg-white capitalize'>
                            {departments?.map((dept: any) => (
                                <SelectItem key={dept.id}
                                    value={dept.id}>
                                    {dept.name}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div> */}
            </div>

            <div className="flex justify-end gap-2 mt-4">
                <Button
                    variant="outline"
                    onClick={clearFilters}
                >
                    Clear
                </Button>
                <Button variant="outline" onClick={onApplyFilters}>Apply</Button>
            </div>
        </PopoverContent>
    );
};

export default TableFilter;
