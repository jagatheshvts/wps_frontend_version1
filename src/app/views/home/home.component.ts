import { Component } from '@angular/core';

import { User } from '@app/shared/models/user';
import { AuthService } from '@app/shared/services/auth.service';
import { AccountService } from '@app/shared/services/account.service';

@Component({ templateUrl: 'home.component.html' })
export class HomeComponent {
    user: User;

    constructor(private accountService: AccountService, private authService: AuthService) {
        this.user = this.accountService.userValue;
    }

    signout() {
        this.authService.logout();
    }
}