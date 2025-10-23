import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Request } from "@nestjs/common";
import { PositionsService } from './positions.service';
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { Request as ExpressRequest } from 'express';

@Controller('positions')
export class PositionsController {
    constructor(private readonly positionsService: PositionsService) {}

    // ✅ Get all positions (protected)
    @UseGuards(JwtAuthGuard)
    @Get()
    async getAll() {
        const positions = await this.positionsService.getAll();
        return { message: "All positions retrieved successfully", data: positions };
    }

    // ✅ Get a single position by ID (protected)
    @UseGuards(JwtAuthGuard)
    @Get(':position_id')
    async getOne(@Param('position_id') positionId: string) {
        const position = await this.positionsService.findById(+positionId);
        if (!position) {
            return { message: `No position found with ID ${positionId}` };
        }
        return { message: "Position retrieved successfully", data: position };
    }

    // ✅ Create new position (protected)
    @UseGuards(JwtAuthGuard)
    @Post()
    async create(
        @Body() body: { position_code: string; position_name: string },
        @Request() req: ExpressRequest & { user: { id: number; username: string; role: string } },
    ) {
        const user_id = req.user.id;
        const created = await this.positionsService.createPosition(
            body.position_code,
            body.position_name,
            user_id
        );
        return { message: "Position created successfully", data: created };
    }

    // ✅ Update existing position (protected)
    @UseGuards(JwtAuthGuard)
    @Put(':position_id')
    async update(
        @Param('position_id') positionId: string,
        @Body() body: { position_code?: string; position_name?: string },
    ) {
        const updated = await this.positionsService.updatePosition(+positionId, body);
        return { message: "Position updated successfully", data: updated };
    }

    // ✅ Delete position (protected)
    @UseGuards(JwtAuthGuard)
    @Delete(':position_id')
    async remove(@Param('position_id') positionId: string) {
        const deleted = await this.positionsService.deletePosition(+positionId);
        return deleted
            ? { message: "Position deleted successfully" }
            : { message: `No position found with ID ${positionId}` };
    }
}
