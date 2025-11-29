import { Component, EventEmitter, Input , Output} from '@angular/core';
import { User } from './user.model';

import { DUMMY_USERS } from '../dummy-users';
// import { CardComponent } from "../shared/card/card.component";
const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);

//   type User = {
//       id: string;
//       avatar: string;
//       name: string;
// }

@Component({
  selector: 'app-user',
  standalone: false,
  // imports: [CardComponent],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {

  // Approch 1
    // @Input({ required:true }) id! :string;
    // @Input({required: true}) avatar!: string;
    // @Input({required: true}) name!: string;


    //Approch 2
    @Input({required: true}) user!: User
    @Input({required: true}) selected!: boolean;
    @Output() select = new EventEmitter<string>();

    get userImage() {
      return 'assets/users/' + this.user.avatar;
    }
    onSelectUser() {
      this.select.emit(this.user.id)
    }

    // This can be used if the approch 1 is followed
    // get userImage() {
    //   return 'assets/users/' + this.avatar;
    // }
    // onSelectUser() {
    //   this.select.emit(this.id)
    // }
   
   
   
}
