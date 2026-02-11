import { Test, TestingModule } from '@nestjs/testing';
import { FichaHistorialService } from './ficha-historial.service';

describe('FichaHistorialService', () => {
  let service: FichaHistorialService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [FichaHistorialService],
    }).compile();

    service = module.get<FichaHistorialService>(FichaHistorialService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
