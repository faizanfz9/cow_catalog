import { Routes } from "@angular/router";
import { CowList } from "./cow-list/cow-list";
import { CowDetail } from "./cow-detail/cow-detail";
import { CowAdd } from "./cow-add/cow-add";

export const COW_ROUTES: Routes = [
    {path: '', component: CowList},
    {path: 'add', component: CowAdd},
    {path: ':id', component: CowDetail},
]