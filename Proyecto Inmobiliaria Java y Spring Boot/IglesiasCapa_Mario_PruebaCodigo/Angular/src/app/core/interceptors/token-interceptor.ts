import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth-service';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {

  let _authService = inject(AuthService);
  let token = _authService.getTokenFromLocalStorage();

  if(token){
    const cloneReq = req.clone({
      headers:req.headers.append('Authorization',`Bearer ${token}`)
    });

    return next(cloneReq);
  }

  return next(req);
};