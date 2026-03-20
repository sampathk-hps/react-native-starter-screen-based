// ============================================================
// EXAMPLE CONTROLLER
// ============================================================
// Responsible for raw API calls only — no business logic here.
// Use the ViewModels layer to compose controller calls.
//
// Pattern:
//   - Each method calls one API endpoint
//   - Returns APIResult<T> (success/failure discriminated union)
//   - Uses ServiceConfig for the base endpoint path
// ============================================================

import { get, post, APIResult } from '../../ApiServices';
import { ServiceConfig } from '../../ServiceConfig';
import {
  ExampleItemRaw,
  mapExampleItem,
  ExampleItemModel,
} from '../models/response/ExampleResponseModel';
import ExampleRequestModel from '../models/request/ExampleRequestModel';

// TODO: Replace with your service's endpoint prefix (defined in ServiceConfig)
const moduleEndpoint = `${ServiceConfig.example.endPoint}example/`;

class ExampleController {
  /**
   * GET request — fetch a list of items.
   * TODO: Replace endpoint and return type with your API.
   */
  async getItems(): Promise<APIResult<ExampleItemModel[]>> {
    const result = await get(`${moduleEndpoint}items`);
    if (result.success) {
      return { ...result, data: mapExampleItem(result.data) };
    }
    return result;
  }

  /**
   * POST request — create a new item.
   * TODO: Replace endpoint and payload type with your API.
   */
  async createItem(
    payload: ExampleRequestModel,
  ): Promise<APIResult<ExampleItemModel[]>> {
    const result = await post(`${moduleEndpoint}items`, payload);
    if (result.success) {
      return { ...result, data: mapExampleItem(result.data) };
    }
    return result;
  }
}

export default new ExampleController();
