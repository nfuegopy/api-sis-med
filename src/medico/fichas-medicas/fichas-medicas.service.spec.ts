import { Test, TestingModule } from '@nestjs/testing';
import { FichasMedicasService } from './fichas-medicas.service';

describe('FichasMedicasService', () => {
  let service: FichasMedicasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [FichasMedicasService],
    }).compile();

    service = module.get<FichasMedicasService>(FichasMedicasService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
