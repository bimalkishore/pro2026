import { Routes } from '@angular/router';
import { HomComponent } from './home/hom/hom.component';
import { TestComponent } from './home/test/test.component';
import { CustomdirectiveComponent } from './home/customdirective/customdirective.component';
import { ProductlistComponent } from './home/productlist/productlist.component';
import { ReactiveformComponent } from './home/reactiveform/reactiveform.component';
import { ReactiveformArrayComponent } from './home/reactiveform-array/reactiveform-array.component';
import { LoopproductComponent } from './home/loopproduct/loopproduct.component';
import { TextComponent } from './home/text/text.component';

export const routes: Routes = [
    {path:'home/hom', component: HomComponent},
    {path: 'home/test', component: TestComponent},
    {path:'home/customdirective', component: CustomdirectiveComponent},
   // {path:'', redirectTo: 'home/hom', pathMatch: 'full'}
   {path: 'home/productlist', component: ProductlistComponent },
   {path: 'home/loopproduct', component: LoopproductComponent},
   {path: 'home/reactiveform', component: ReactiveformComponent},
   {path:'home/reactiveform-array', component: ReactiveformArrayComponent},
   {path:'home/text', component: TextComponent}
];