import { BaseEntity } from '../../base/entity/base';
import { Column, Entity } from 'typeorm';

/**
 * 天勤日历代办
 */
@Entity('tianqin_calendar')
export class TianqinCalendarEntity extends BaseEntity {
  @Column({ comment: '标题' })
  title: string;

  @Column({ comment: '开始日期，格式 YYYY-MM-DD', nullable: true })
  startDate: string;

  @Column({ comment: '结束日期，格式 YYYY-MM-DD', nullable: true })
  endDate: string;

  @Column({ comment: '开始时间，格式 HH:mm', nullable: true })
  startTime: string;

  @Column({ comment: '结束时间，格式 HH:mm', nullable: true })
  endTime: string;

  @Column({ comment: '是否全天（0否/1是）', default: 0 })
  allDay: number;

  @Column({
    comment: '分类：work工作/life生活/study学习/other其他',
    nullable: true,
  })
  category: string;

  @Column({
    comment: '优先级：high高/mid中/low低',
    nullable: true,
  })
  priority: string;

  @Column({ comment: '是否完成（0未完成/1已完成）', default: 0 })
  done: number;

  @Column({ comment: '备注', length: 1000, nullable: true })
  remark: string;
}
