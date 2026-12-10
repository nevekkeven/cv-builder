import { TestBed } from '@angular/core/testing';
import { ContactRepository } from './contact-repository';

describe('ContactRepository', () => {
  let repository: ContactRepository;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    repository = TestBed.inject(ContactRepository);
  });

  it('saves and retrieves a single contact from local storage', () => {
    const contact = repository.save({
      firstName: 'Ada',
      lastName: 'Lovelace',
      address: {
        street: '1 Main Street',
        city: 'London',
        zipCode: 'SW1A 1AA',
        country: 'United Kingdom',
      },
      phone: '123456789',
      email: 'ada@example.com',
    });

    expect(repository.get()).toEqual(contact);
  });

  it('replaces the single saved contact', () => {
    repository.save({
      firstName: 'Ada',
      lastName: 'Lovelace',
      address: { street: '', city: '', zipCode: '', country: '' },
      phone: '123',
      email: 'ada@example.com',
    });

    const updatedContact = {
      firstName: 'Augusta',
      lastName: 'Lovelace',
      address: { street: '', city: '', zipCode: '', country: '' },
      phone: '456',
      email: 'augusta@example.com',
    };

    repository.save(updatedContact);
    expect(repository.get()).toEqual(updatedContact);
  });
});
