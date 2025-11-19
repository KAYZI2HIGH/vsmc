"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ConstructorParam } from "@/lib/deployment-types";
import { Trash2 } from "lucide-react";

interface ConstructorParamRowProps {
  param: ConstructorParam;
  onUpdate: (id: string, field: string, value: string) => void;
  onRemove: (id: string) => void;
}

export function ConstructorParamRow({
  param,
  onUpdate,
  onRemove,
}: ConstructorParamRowProps) {
  return (
    <div className="flex flex-col gap-2 border-b pb-3">
      <div className="flex justify-between items-center">
        <p className="text-xs text-muted-foreground">
          Parameter ID: {param.id}
        </p>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onRemove(param.id)}
          className="text-destructive hover:bg-destructive/10"
        >
          <Trash2 size={16} />
        </Button>
      </div>
      <div className="flex-1 flex gap-4 items-center">
        <label className="text-xs text-muted-foreground">Name</label>
        <Input
          placeholder="e.g., owner"
          value={param.name}
          onChange={(e) => onUpdate(param.id, "name", e.target.value)}
          className="mt-1 h-8"
        />
      </div>
      <div className="flex-1 flex gap-4 items-center">
        <label className="text-xs text-muted-foreground">Type</label>
        <Select
          value={param.type}
          onValueChange={(value) => onUpdate(param.id, "type", value)}
        >
          <SelectTrigger className="h-8 text-xs w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Solidity Types</SelectLabel>
              <SelectItem value="string">string</SelectItem>
              <SelectItem value="uint256">uint256</SelectItem>
              <SelectItem value="address">address</SelectItem>
              <SelectItem value="bool">bool</SelectItem>
              <SelectItem value="bytes">bytes</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      <div className="flex-1 flex gap-4 items-center">
        <label className="text-xs text-muted-foreground">Value</label>
        <Input
          placeholder={
            param.type === "address"
              ? "0x..."
              : param.type === "uint256"
              ? "Enter number"
              : param.type === "bool"
              ? "true or false"
              : param.type === "bytes"
              ? "0x..."
              : "Enter value"
          }
          value={param.value}
          onChange={(e) => onUpdate(param.id, "value", e.target.value)}
          className="mt-1 h-8"
          type={param.type === "uint256" ? "number" : "text"}
        />
        <span className="text-xs text-muted-foreground">
          {param.type === "address" &&
            !param.value.startsWith("0x") &&
            param.value &&
            "Invalid address"}
          {param.type === "uint256" &&
            isNaN(Number(param.value)) &&
            param.value &&
            "Invalid number"}
          {param.type === "bool" &&
            !["true", "false"].includes(param.value.toLowerCase()) &&
            param.value &&
            "Use true/false"}
        </span>
      </div>
    </div>
  );
}
