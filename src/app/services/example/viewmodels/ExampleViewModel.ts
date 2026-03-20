// ============================================================
// EXAMPLE VIEW MODEL
// ============================================================
// Business logic layer between screens and controllers.
// Screens call ViewModels; ViewModels call Controllers.
//
// Pattern:
//   - Compose one or more controller calls
//   - Apply business logic (filtering, sorting, transformation)
//   - Return typed data or null/undefined on failure
//   - Handle errors internally (log, toast, alert) as needed
// ============================================================

import ExampleController from '../controllers/ExampleController';
import { ExampleItemModel } from '../models/response/ExampleResponseModel';
import ExampleRequestModel from '../models/request/ExampleRequestModel';

export namespace ExampleViewModel {
  /**
   * Fetch the list of example items.
   * Returns the items array on success, or null on failure.
   */
  export async function getItems(): Promise<ExampleItemModel[] | null> {
    const result = await ExampleController.getItems();
    if (result.success) {
      return result.data;
    }
    // TODO: Handle error (e.g., ToastUtils.showErrorToast(result.message))
    return null;
  }

  /**
   * Create a new example item.
   * Returns the created item on success, or null on failure.
   */
  export async function createItem(
    payload: ExampleRequestModel,
  ): Promise<ExampleItemModel[] | null> {
    const result = await ExampleController.createItem(payload);
    if (result.success) {
      return result.data;
    }
    // TODO: Handle error
    return null;
  }
}
