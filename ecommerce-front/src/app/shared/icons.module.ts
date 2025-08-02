import { NgModule } from '@angular/core';
import {  LucideAngularModule, 
          Package, 
          ShoppingCart, 
          Users, 
          Edit, 
          Trash2, 
          ArrowLeft, Eye } from 'lucide-angular';

const icons = {
  Package,
  ShoppingCart,
  Users,
  Edit,
  Trash2,
  ArrowLeft, Eye
};

@NgModule({
  exports: [LucideAngularModule],
  imports: [LucideAngularModule.pick(icons)],
})
export class IconsModule {}
