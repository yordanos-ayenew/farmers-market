import type { ProductCreateRequestDto, ProductResponseDto, ProductUpdateRequestDto } from "../types/api";
import type { Product, ProductInput } from "../types/domain";

export function mapProductResponseDto(dto: ProductResponseDto): Product {
  return {
    id: dto.id,
    farmerId: dto.farmerId,
    name: dto.name,
    description: dto.description,
    category: dto.category,
    unit: dto.unit,
    priceEtb: dto.priceEtb,
    stockQuantity: dto.stockQuantity,
    isActive: dto.isActive,
    imageUrl: dto.imageUrl,
    createdUtc: dto.createdUtc,
    updatedUtc: dto.updatedUtc,
  };
}

export function mapProductInputToCreateRequestDto(input: ProductInput): ProductCreateRequestDto {
  return {
    name: input.name.trim(),
    ...(input.description?.trim() ? { description: input.description.trim() } : {}),
    category: input.category,
    unit: input.unit,
    priceEtb: input.priceEtb,
    stockQuantity: input.stockQuantity,
    isActive: input.isActive,
  };
}

export function mapProductInputToUpdateRequestDto(input: ProductInput): ProductUpdateRequestDto {
  return mapProductInputToCreateRequestDto(input);
}
