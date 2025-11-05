import { MediaCreateInputGql, MediaGetInputGql, MediaModel, MediaUpdateInputGql } from "./media.model";
import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import { MediaService } from "./media.service";
import { MediaCreateInputDto, MediaDto, MediaGetInputDto, MediaUpdateInputDto } from "./media.dto";

@Resolver(() => MediaModel)
export class MediaResolver {
  constructor(
    private mediaService: MediaService
  ) {
  }

  @Query(() => MediaModel)
  async mediaGet(@Args("data", { type: () => MediaGetInputGql }) data: MediaGetInputDto): Promise<MediaDto> {
    return this.mediaService.get(data);
  }

  @Query(() => [MediaModel])
  async mediaList(): Promise<MediaDto[]> {
    return this.mediaService.list();
  }

  @Mutation(() => MediaModel)
  async mediaCreate(@Args("data", { type: () => MediaCreateInputGql }) data: MediaCreateInputDto): Promise<MediaDto> {
    return this.mediaService.create(data);
  }

  @Mutation(() => MediaModel)
  async mediaUpdate(@Args("data", { type: () => MediaGetInputGql }) data: MediaGetInputDto, @Args("update", { type: () => MediaUpdateInputGql }) update: MediaUpdateInputDto): Promise<MediaDto> {
    return this.mediaService.update(data, update);
  }

}
