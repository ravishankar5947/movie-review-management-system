import { Module } from "@nestjs/common";
import { ReviewsController } from "./reviews.controller";
import { ReviesService } from "./reviews.service";

@Module({
  controllers: [ReviewsController],
  providers: [ReviesService],
})
export class ReviewsModule {}
