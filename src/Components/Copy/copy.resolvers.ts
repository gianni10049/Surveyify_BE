import { CopyCreateInputGql, CopyGetInputGql, CopyListInputGql, CopyModel, CopyUpdateInputGql } from "./copy.model";
import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import { CopyService } from "./copy.service";
import { CopyCreateInputDto, CopyDto, CopyGetInputDto, CopyListInputDto, CopyUpdateInputDto } from "./copy.dto";

@Resolver(() => CopyModel)
export class CopyResolver {

  constructor(
    private copyService: CopyService
  ) {
  }

  @Query(() => CopyModel)
  async copyGet(
    @Args("data", { type: () => CopyGetInputGql }) data: CopyGetInputDto
  ): Promise<CopyDto> {
    return this.copyService.get(data);
  }

  @Query(() => [CopyModel])
  async copyList(
    @Args("data", { type: () => CopyListInputGql }) data: CopyListInputDto
  ): Promise<CopyDto[]> {
    return this.copyService.list(data);
  }

  @Mutation(() => CopyModel)
  async copyCreate(
    @Args("data", { type: () => CopyCreateInputGql }) data: CopyCreateInputDto
  ): Promise<CopyDto> {
    return this.copyService.create(data);
  }

  @Mutation(() => CopyModel)
  async copyUpdate(
    @Args("data", { type: () => CopyGetInputGql }) data: CopyGetInputDto,
    @Args("update", { type: () => CopyUpdateInputGql }) update: CopyUpdateInputDto
  ): Promise<CopyDto> {
    return this.copyService.update(data, update);
  }

}
