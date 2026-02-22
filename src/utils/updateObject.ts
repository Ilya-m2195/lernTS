import type {MyPartial} from "../types/myPartial";

function updateObject <T> (obj: T, updateFields: MyPartial<T>): T {
    return {...obj, ...updateFields}
}