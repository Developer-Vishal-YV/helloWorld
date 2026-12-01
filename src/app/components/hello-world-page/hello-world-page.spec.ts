import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HelloWorldPage } from './hello-world-page';

describe('HelloWorldPage', () => {
  let component: HelloWorldPage;
  let fixture: ComponentFixture<HelloWorldPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HelloWorldPage],
    }).compileComponents();

    fixture = TestBed.createComponent(HelloWorldPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
