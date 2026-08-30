import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'

/**
 * Skeleton root module. Feature modules (auth, users, requisitions, candidates,
 * artisans, dashboard) and TypeOrmModule.forRootAsync land here later.
 */
@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true })],
})
export class AppModule {}
