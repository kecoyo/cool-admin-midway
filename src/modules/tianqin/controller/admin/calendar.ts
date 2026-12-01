import { TianqinCalendarEntity } from '../../entity/calendar';
import { Inject, Provide } from '@midwayjs/core';
import { CoolController, BaseController } from '@cool-midway/core';
import { TianqinCalendarService } from '../../service/calendar';

/**
 * 天勤日历代办
 */
@Provide()
@CoolController({
  api: ['add', 'update', 'info', 'list', 'page', 'delete'],
  entity: TianqinCalendarEntity,
  service: TianqinCalendarService,
  pageQueryOp: {
    fieldEq: ['category', 'priority', 'done', 'allDay'],
    keyWordLikeFields: ['title', 'remark'],
    addOrderBy: {
      startDate: 'DESC',
    },
  },
})
export class AdminTianqinCalendarController extends BaseController {
  @Inject()
  tianqinCalendarService: TianqinCalendarService;
}
