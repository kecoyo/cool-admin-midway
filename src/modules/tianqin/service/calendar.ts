import { TianqinCalendarEntity } from '../entity/calendar';
import { Provide } from '@midwayjs/core';
import { BaseService } from '@cool-midway/core';
import { InjectEntityModel } from '@midwayjs/typeorm';
import { Repository } from 'typeorm';

/**
 * 天勤日历代办
 */
@Provide()
export class TianqinCalendarService extends BaseService {
  @InjectEntityModel(TianqinCalendarEntity)
  tianqinCalendarEntity: Repository<TianqinCalendarEntity>;
}
