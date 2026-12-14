import { TestBed } from '@angular/core/testing';

import { ExpenseService } from './expense-service.service';

describe('ExpenseService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: ExpenseService = TestBed.inject(ExpenseService);
    expect(service).toBeTruthy();
  });
});
